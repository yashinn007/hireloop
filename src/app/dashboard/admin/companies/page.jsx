import CompaniesTable from "@/components/dashboard/admin/CompaniesTable";
import { getCompanies } from "@/lib/api/companies";

const AdminCompaniesPage = async () => {
  const companies = await getCompanies();

  return (
    <div className="space-y-6 p-10">
      <div>
        <h2 className="text-3xl font-semibold">Companies for review</h2>

        <p className="mt-1 text-md text-default-500">
          Review and manage company registration requests.
        </p>
      </div>

      <CompaniesTable companies={companies} />
    </div>
  );
};

export default AdminCompaniesPage;
