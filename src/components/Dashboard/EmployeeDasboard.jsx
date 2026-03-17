import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthProvider";
import { supabase } from "../../utils/supabaseClient";
import { toast } from "react-hot-toast";
import { 
  LogOut, 
  User, 
  CheckCircle, 
  Clock, 
  XCircle, 
  AlertCircle,
  Play,
  Check,
  X,
  Calendar,
  Tag,
  RefreshCw
} from "lucide-react";

const EmployeeDashboard = () => {
  const { userData, user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    try {
      if (!user) return;
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('assigned_to', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
    
    const taskSub = supabase
      .channel('my-tasks')
      .on('postgres_changes', { 
        event: '*', 
        schema: 'public', 
        table: 'tasks',
        filter: `assigned_to=eq.${user?.id}`
      }, fetchTasks)
      .subscribe();

    return () => supabase.removeChannel(taskSub);
  }, [user]);

  const updateTaskStatus = async (taskId, updates) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', taskId);

      if (error) throw error;
      
      // Optimistically update local state immediately
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId ? { ...task, ...updates } : task
        )
      );
      
      toast.success("Task updated");
    } catch (error) {
      toast.error("Failed to update task");
    }
  };

  const handleAccept = (taskId) => {
    updateTaskStatus(taskId, { active: true, new_task: false });
  };

  const handleComplete = (taskId) => {
    updateTaskStatus(taskId, { completed: true, active: false });
  };

  const handleFail = (taskId) => {
    updateTaskStatus(taskId, { failed: true, active: false });
  };

  const getStatus = (task) => {
    if (task.completed) return 'completed';
    if (task.failed) return 'failed';
    if (task.active) return 'active';
    return 'new';
  };

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(t => getStatus(t) === filter);

  const stats = {
    new: tasks.filter(t => t.new_task && !t.active && !t.completed && !t.failed).length,
    active: tasks.filter(t => t.active && !t.completed && !t.failed).length,
    completed: tasks.filter(t => t.completed).length,
    failed: tasks.filter(t => t.failed).length
  };

  const statusConfig = {
    new: { icon: AlertCircle, color: 'blue', label: 'New' },
    active: { icon: Clock, color: 'yellow', label: 'In Progress' },
    completed: { icon: CheckCircle, color: 'green', label: 'Completed' },
    failed: { icon: XCircle, color: 'red', label: 'Failed' }
  };

  return (
    <div className="min-h-screen bg-dark-900 text-gray-200">
      {/* Header */}
      <header className="bg-dark-800 border-b border-dark-700 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Welcome back,</p>
              <h1 className="text-xl font-bold text-gray-100">{userData?.first_name || 'Employee'}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={fetchTasks}
              className="flex items-center gap-2 px-4 py-2 bg-dark-700 hover:bg-dark-600 text-gray-300 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(statusConfig).map(([key, config]) => (
            <div 
              key={key}
              className={`bg-${config.color}-500/10 border border-${config.color}-500/20 p-5 rounded-xl`}
            >
              <div className="flex items-center gap-3">
                <config.icon className={`w-8 h-8 text-${config.color}-400`} />
                <div>
                  <p className={`text-3xl font-bold text-${config.color}-400`}>{stats[key]}</p>
                  <p className="text-sm text-gray-500">{config.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['all', 'new', 'active', 'completed', 'failed'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filter === f 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-dark-700 text-gray-400 hover:bg-dark-600'
              }`}
            >
              {f === 'all' ? 'All Tasks' : statusConfig[f]?.label || f}
            </button>
          ))}
        </div>

        {/* Tasks */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading tasks...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="card text-center py-12 text-gray-500">
            No tasks found
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTasks.map(task => {
              const status = getStatus(task);
              const config = statusConfig[status];
              return (
                <div 
                  key={task.id} 
                  className={`card border-l-4 border-l-${config.color}-500`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium bg-${config.color}-500/20 text-${config.color}-400`}>
                      {config.label}
                    </span>
                    {task.priority && (
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        task.priority === 'High' ? 'bg-red-500/20 text-red-400' :
                        task.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {task.priority}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-100 mb-2">{task.title}</h3>
                  <p className="text-sm text-gray-400 mb-4 line-clamp-2">{task.description}</p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    {task.date && (
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {task.date}
                      </div>
                    )}
                    {task.category && (
                      <div className="flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5" />
                        {task.category}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  {status === 'new' && (
                    <button
                      onClick={() => handleAccept(task.id)}
                      className="w-full btn-primary flex items-center justify-center gap-2"
                    >
                      <Play className="w-4 h-4" />
                      Accept Task
                    </button>
                  )}
                  {status === 'active' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleComplete(task.id)}
                        className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg flex items-center justify-center gap-2 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Complete
                      </button>
                      <button
                        onClick={() => handleFail(task.id)}
                        className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg flex items-center justify-center gap-2 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Failed
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default EmployeeDashboard;
