import UsersTable from "@/components/dashboard/admin/UsersTable";
import { getUsersList } from "@/lib/api/users";

const AdminUsersPage = async () => {
  const data = await getUsersList();
  const users = data.users || [];

  return (
    <div className="space-y-6 p-12">
      <UsersTable users={users} />
    </div>
  );
};

export default AdminUsersPage;
