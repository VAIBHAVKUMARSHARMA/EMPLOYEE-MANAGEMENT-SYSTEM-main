import React, { useEffect, useState } from "react";
import AdminLayout from "../Admin/AdminLayout";
import { supabase } from "../../utils/supabaseClient";
import { 
  Users, 
  ClipboardList, 
  CheckCircle, 
  Clock, 
  XCircle,
  AlertCircle,
  TrendingUp,
  RefreshCw
} from "lucide-react";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalTasks: 0,
    newTasks: 0,
    activeTasks: 0,
    completedTasks: 0,
    failedTasks: 0
  });
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      // Fetch employees count
      const { count: empCount } = await supabase
        .from('profiles')
        .select('*', { count: 'exact', head: true })
        .eq('role', 'employee');

      // Fetch tasks with profiles
      const { data: tasks } = await supabase
        .from('tasks')
        .select('*, profiles(first_name)')
        .order('created_at', { ascending: false });

      const taskList = tasks || [];
      setStats({
        totalEmployees: empCount || 0,
        totalTasks: taskList.length,
        newTasks: taskList.filter(t => t.new_task && !t.active && !t.completed && !t.failed).length,
        activeTasks: taskList.filter(t => t.active && !t.completed && !t.failed).length,
        completedTasks: taskList.filter(t => t.completed).length,
        failedTasks: taskList.filter(t => t.failed).length
      });
      setRecentTasks(taskList.slice(0, 5));
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const channel = supabase
      .channel('admin-dashboard')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, fetchData)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'profiles' }, fetchData)
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const statCards = [
    { label: 'Total Employees', value: stats.totalEmployees, icon: Users, color: 'primary' },
    { label: 'New Tasks', value: stats.newTasks, icon: AlertCircle, color: 'blue' },
    { label: 'In Progress', value: stats.activeTasks, icon: Clock, color: 'yellow' },
    { label: 'Completed', value: stats.completedTasks, icon: CheckCircle, color: 'green' },
    { label: 'Failed', value: stats.failedTasks, icon: XCircle, color: 'red' },
  ];

  const getStatusBadge = (task) => {
    if (task.completed) return { label: 'Completed', color: 'green' };
    if (task.failed) return { label: 'Failed', color: 'red' };
    if (task.active) return { label: 'Active', color: 'yellow' };
    return { label: 'New', color: 'blue' };
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-100">Dashboard</h1>
            <p className="text-gray-500">Overview of your employee management system</p>
          </div>
          <button
            onClick={fetchData}
            className="flex items-center gap-2 px-4 py-2 bg-dark-700 hover:bg-dark-600 text-gray-300 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {statCards.map(({ label, value, icon: Icon, color }) => (
            <div 
              key={label} 
              className={`bg-${color}-500/10 border border-${color}-500/20 p-5 rounded-xl`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 bg-${color}-500/20 rounded-lg`}>
                  <Icon className={`w-5 h-5 text-${color}-400`} />
                </div>
                <div>
                  <p className={`text-2xl font-bold text-${color}-400`}>{value}</p>
                  <p className="text-xs text-gray-500">{label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-200">Recent Tasks</h2>
            <a href="/admin/tasks" className="text-sm text-primary-400 hover:text-primary-300">
              View all →
            </a>
          </div>
          
          {recentTasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tasks yet</p>
          ) : (
            <div className="space-y-3">
              {recentTasks.map(task => {
                const status = getStatusBadge(task);
                return (
                  <div 
                    key={task.id} 
                    className="flex items-center justify-between p-3 bg-dark-700/30 rounded-lg hover:bg-dark-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-dark-600 rounded-lg flex items-center justify-center">
                        <ClipboardList className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-200">{task.title}</p>
                        <p className="text-xs text-gray-500">
                          Assigned to: {task.profiles?.first_name || 'Unassigned'}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium bg-${status.color}-500/20 text-${status.color}-400`}>
                      {status.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
