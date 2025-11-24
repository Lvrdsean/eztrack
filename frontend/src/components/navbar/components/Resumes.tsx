import "./Resumes.scss";
import Table from "@/components/navbar/components/Table";
import { TableType, TableRow } from "@/types/Table";

type ResumesProps = {
    date?: string;
    fileName?: string;
};

const Resumes: React.FC<ResumesProps> = ({ date, fileName }) => {
    return (
        <div className="resumes__container">
            <h2 className="resumes__header">Resumes</h2>
            <Table type={TableType.RESUME} row={TableRow.TOP}>
                <p className="resumes__label">Date</p>
                <p className="resumes__label">File Name</p>
            </Table>
            <Table type={TableType.RESUME} row={TableRow.MIDDLE}>
                <p className="resumes__content">{date}01/24/2023</p>
                <p className="resumes__content">
                    {fileName}John_Doe_Resume.pdf
                </p>
            </Table>
            <Table type={TableType.RESUME} row={TableRow.BOTTOM}>
                <p className="resumes__content">{date}05/16/2024</p>
                <p className="resumes__content">
                    {fileName}Doe_Jane_Resume.pdf
                </p>
            </Table>
        </div>
    );
};

export default Resumes;
