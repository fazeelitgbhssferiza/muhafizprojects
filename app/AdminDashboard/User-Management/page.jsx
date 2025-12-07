"use client";

import { useEffect, useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/react-tabs";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Users, LogIn, Shield } from "lucide-react";
import { apiRequest } from "@/app/authservice/page";

export default function DashboardTabs() {
  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all users and admins
  const fetchData = async () => {
    setLoading(true);
    try {
      const userRes = await apiRequest("/users", { method: "GET", includeAuth: true });
      const adminRes = await apiRequest("/admins", { method: "GET", includeAuth: true });

      setUsers(userRes?.data || []);
      setAdmins(adminRes?.data || []);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Calculate active counts from status
  const activeUsersCount = users.filter(u => u.status === "Active").length;
  const activeAdminsCount = admins.filter(a => a.status === "Active").length;

  if (loading) return <p className="text-center mt-10 text-gray-600">Loading...</p>;

  return (
    <div className="w-full max-w-6xl mx-auto p-4 md:p-6">
      <Tabs defaultValue="user" className="w-full">

        {/* Tabs Header */}
        <TabsList className="grid grid-cols-2 w-full sm:w-1/2 mx-auto">
          <TabsTrigger value="user">User</TabsTrigger>
          <TabsTrigger value="admin">Admin</TabsTrigger>
        </TabsList>

        {/* ================= USER TAB ================= */}
        <TabsContent value="user" className="mt-6 space-y-6">

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Total Users</CardTitle>
                <Users className="w-8 h-8 text-sky-500" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{users.length}</p>
              </CardContent>
            </Card>

            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Active Users</CardTitle>
                <LogIn className="w-8 h-8 text-green-500" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{activeUsersCount}</p>
              </CardContent>
            </Card>
          </div>

          {/* User Table */}
          <Card className="shadow-md overflow-auto bg-white">
            <CardHeader>
              <CardTitle>User Report</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table className="min-w-[600px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((us, i) => (
                    <TableRow key={i}>
                      <TableCell>{us.name}</TableCell>
                      <TableCell>{us.email}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 text-white rounded ${
                            us.status === "Active" ? "bg-green-600" : "bg-gray-600"
                          }`}
                        >
                          {us.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* ================= ADMIN TAB ================= */}
        <TabsContent value="admin" className="mt-6 space-y-6">

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Total Admins</CardTitle>
                <Shield className="w-8 h-8 text-orange-500" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{admins.length}</p>
              </CardContent>
            </Card>

            <Card className="shadow-md bg-gray-100">
              <CardHeader className="flex items-center justify-between">
                <CardTitle>Active Admins</CardTitle>
                <Shield className="w-8 h-8 text-green-500" />
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{activeAdminsCount}</p>
              </CardContent>
            </Card>
          </div>

          {/* Admin Table */}
          <Card className="shadow-md overflow-auto bg-white">
            <CardHeader>
              <CardTitle>Admin Report</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table className="min-w-[500px]">
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {admins.map((a, i) => (
                    <TableRow key={i}>
                      <TableCell>{a.name}</TableCell>
                      <TableCell>{a.email}</TableCell>
                      <TableCell>
                        <span
                          className={`px-2 py-1 text-white rounded ${
                            a.status === "Active" ? "bg-green-600" : "bg-gray-600"
                          }`}
                        >
                          {a.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
