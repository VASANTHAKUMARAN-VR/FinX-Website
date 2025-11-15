import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { signup } from '../api';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Button } from './ui/button';
import { UserPlus } from 'lucide-react';

export default function CreateUserModal({ isMobile = false }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      const response = await signup(formData.fullName, formData.email, formData.password);

      if (response.success === "true") {
        
        toast.success('User account created successfully!');
        setOpen(false);

        setFormData({
          fullName: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
      } else {
        toast.error(response.message || 'Failed to create user');
      }
    } catch (error) {
      toast.error('Server not reachable. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isMobile ? (
          <button className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#4CAF50] hover:bg-[#45a049] text-white rounded-xl transition-all shadow-lg">
            <UserPlus className="h-5 w-5" />
            <span>Create New User</span>
          </button>
        ) : (
          <Button className="flex items-center gap-2 bg-[#4CAF50] hover:bg-[#45a049] shadow-lg shadow-green-500/20">
            <UserPlus className="h-4 w-4" />
            Create New User
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-[#0a2540]">Create New User Account</DialogTitle>
          <DialogDescription className="text-gray-600">
            Add a new user to the FinX Conclave & Awards 2026 system
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">

          <div>
            <label className="block text-[#0a2540] mb-2">Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4CAF50]"
              placeholder="John Doe"
              required
            />
          </div>

          <div>
            <label className="block text-[#0a2540] mb-2">Email Address</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4CAF50]"
              placeholder="user@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-[#0a2540] mb-2">Password</label>
            <input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4CAF50]"
              placeholder="Minimum 6 characters"
              required
            />
          </div>

          <div>
            <label className="block text-[#0a2540] mb-2">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4CAF50]"
              placeholder="Re-enter password"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1 border-gray-300">
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 bg-[#4CAF50] hover:bg-[#45a049]">
              {loading ? "Creating..." : "Create User"}
            </Button>
          </div>

        </form>
      </DialogContent>
    </Dialog>
  );
}
