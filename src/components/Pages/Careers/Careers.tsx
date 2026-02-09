import LinkButton from "../../Molecules/LinkButton/LinkButton";
import ReusableDataGrid from "../../Organisms/Table/Table";

export interface CareersProps {
  text?: string[];
}

const Careers: React.FC<CareersProps> = () => {
  return (
    <>
    <ReusableDataGrid
        columns = {[
            { field: 'job_position', headerName: 'Job Position', width: 250 },
            { field: 'name', headerName: 'Name', width: 250 },
            { field: 'email', headerName: 'Email', width: 250 },
            { field: 'applied_date', headerName: 'Applied Date', width: 250 },
            { field: 'phone', headerName: 'Phone', width: 250 },
            {field: 'resume', headerName: 'Resume',width: 250, renderCell: (params) => <LinkButton href={params.value} label="Download Resume"/>,},
        ]}
        headerStyle={{textAlign : "center"}}
        rows = {[
            {
                id: 1,
                job_position: 'Frontend Developer',
                name: 'John Doe',
                email: 'john@example.com',
                applied_date: '01-12-25',
                phone: '1234567890',
                resume: 'https://example.com/john_resume.pdf',
            },
            {
                id: 2,
                job_position: 'Backend Developer',
                name: 'Jane Smith',
                email: 'jane@example.com',
                applied_date: '01-12-25',
                phone: '9087654321',
                resume: 'https://example.com/jane_resume.pdf',
            },
        ]}
    />

    </>
  );
};

export default Careers;
