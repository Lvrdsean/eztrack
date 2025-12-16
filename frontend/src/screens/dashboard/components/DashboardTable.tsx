import "./DashboardTable.scss";
import { dashboardTableData } from "@/types/DashboardTableData";
import Table from "@/components/table/Table";
import { TableRow, TableType } from "@/types/Table";

type DashboardTableProps = {
    activePage: number;
};

const DashboardTable: React.FC<DashboardTableProps> = ({ activePage }) => {
    // constants
    const ROWS_PER_PAGE = 13; // change to smaller number to see across pages

    const startIndex = (activePage - 1) * ROWS_PER_PAGE;
    const endIndex = startIndex + ROWS_PER_PAGE;

    const rows = dashboardTableData.slice(startIndex, endIndex);

    return (
        <>
            <Table type={TableType.DEFAULT} row={TableRow.TOP}>
                <p className="dashboard_table__label">Date</p>
                <p className="dashboard_table__label">Company Name</p>
                <p className="dashboard_table__label">Position</p>
                <p className="dashboard_table__label">Location</p>
                <p className="dashboard_table__label">Salary</p>
                <p className="dashboard_table__label">Status</p>
            </Table>
            {rows.map((row, index) => {
                const isLastRow =
                    index === ROWS_PER_PAGE - 1 &&
                    rows.length === ROWS_PER_PAGE;
                return (
                    <Table
                        key={`row-${index}`}
                        type={TableType.DEFAULT}
                        row={isLastRow ? TableRow.BOTTOM : TableRow.MIDDLE}
                    >
                        <p className="dashboard_table__content">{row.date}</p>
                        <p className="dashboard_table__content">
                            {row.company}
                        </p>
                        <p className="dashboard_table__content">
                            {row.position}
                        </p>
                        <p className="dashboard_table__content">
                            {row.location}
                        </p>
                        <p className="dashboard_table__content">{row.salary}</p>
                        <p className="dashboard_table__content">{row.status}</p>
                    </Table>
                );
            })}
            {Array.from({
                length: ROWS_PER_PAGE - rows.length,
            }).map((_, index) => {
                const absoluteIndex = rows.length + index;
                const isLastRow = absoluteIndex === ROWS_PER_PAGE - 1;
                return (
                    <Table
                        key={`empty-${index}`}
                        type={TableType.DEFAULT}
                        row={isLastRow ? TableRow.BOTTOM : TableRow.MIDDLE}
                    >
                        <p className="dashboard_table__content">N/A</p>
                        <p className="dashboard_table__content">N/A</p>
                        <p className="dashboard_table__content">N/A</p>
                        <p className="dashboard_table__content">N/A</p>
                        <p className="dashboard_table__content">N/A</p>
                        <p className="dashboard_table__content">N/A</p>
                    </Table>
                );
            })}
        </>
    );
};

export default DashboardTable;
