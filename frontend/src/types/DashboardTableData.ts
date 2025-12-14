export type ApplicationStatus =
    | "Received"
    | "Rejected"
    | "Interviewing"
    | "Pending"
    | "Saved"
    | "Applied";

export type DashboardTableData = {
    date: string;
    company: string;
    position: string;
    location: string;
    salary: string;
    status: ApplicationStatus;
};

export const dashboardTableData: DashboardTableData[] = [
    {
        date: "01/24/2023",
        company: "Mitsubishi",
        position: "Graphic Designer",
        location: "Oklahoma City, OK",
        salary: "$80,000",
        status: "Received",
    },
    {
        date: "01/24/2023",
        company: "Louis Vuitton",
        position: "Marketing Specialist",
        location: "New Orleans, LA",
        salary: "$150,000",
        status: "Rejected",
    },
    {
        date: "01/24/2023",
        company: "Sony",
        position: "Production Assistant",
        location: "Newark, NJ",
        salary: "$120,000",
        status: "Interviewing",
    },
    {
        date: "01/24/2023",
        company: "Google",
        position: "Solutions Manager",
        location: "San Francisco, CA",
        salary: "$100,000",
        status: "Pending",
    },
    {
        date: "01/24/2023",
        company: "Meta",
        position: "Production Engineer",
        location: "Los Angeles, CA",
        salary: "$200,000",
        status: "Saved",
    },
    {
        date: "01/24/2023",
        company: "Uber",
        position: "Quality Assurance Tester",
        location: "Cleveland, OH",
        salary: "$150,000",
        status: "Applied",
    },
    {
        date: "01/24/2023",
        company: "Microsoft",
        position: "Senior Project Manager",
        location: "Fort Wayne, IN",
        salary: "$230,000",
        status: "Rejected",
    },
    {
        date: "01/24/2023",
        company: "The Walt Disney Company",
        position: "Human Resources Manager",
        location: "Philadelphia, PA",
        salary: "$125,000",
        status: "Interviewing",
    },
    {
        date: "01/24/2023",
        company: "Mastercard",
        position: "Business Analyst",
        location: "Miami, FL",
        salary: "$90,000",
        status: "Applied",
    },
    {
        date: "01/24/2023",
        company: "Lyft",
        position: "Founding Engineer",
        location: "Milwaukee, WI",
        salary: "$290,000",
        status: "Received",
    },
    {
        date: "01/24/2023",
        company: "IBM",
        position: "Senior Software Engineer",
        location: "New York City, NY",
        salary: "$180,000",
        status: "Saved",
    },
    {
        date: "01/24/2023",
        company: "Apple",
        position: "Junior iOS Developer",
        location: "Cupertino, CA",
        salary: "$160,000",
        status: "Interviewing",
    },
    {
        date: "01/24/2023",
        company: "Doordash",
        position: "Account Executive",
        location: "Atlanta, GA",
        salary: "$210,000",
        status: "Applied",
    },
];
