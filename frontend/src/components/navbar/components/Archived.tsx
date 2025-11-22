import "./Archived.scss";
import Table from "@/components/navbar/components/Table";
import { TableType, TableRow } from "@/types/Table";

type ArchivedProps = {
    date?: string;
    applicationName?: string;
};

const Archived: React.FC<ArchivedProps> = ({ date, applicationName }) => {
    return (
        <div className="archived__container">
            <h2 className="archived__header">Archived Applications</h2>
            <Table type={TableType.ARCHIVED} row={TableRow.TOP}>
                <p className="archived__label">Date</p>
                <p className="archived__label">Application Name</p>
            </Table>
            <Table type={TableType.ARCHIVED} row={TableRow.MIDDLE}>
                <p className="archived__content">{date}09/30/2018</p>
                <p className="archived__content">
                    {applicationName}Buzzfeed - Associate Software Engineer
                </p>
            </Table>
            <Table type={TableType.ARCHIVED} row={TableRow.BOTTOM}>
                <p className="archived__content">{date}04/17/2019</p>
                <p className="archived__content">
                    {applicationName}Airbnb - Fullstack Engineer
                </p>
            </Table>
        </div>
    );
};

export default Archived;
