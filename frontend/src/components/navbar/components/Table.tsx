import "./Table.scss";
import { TableRow, TableType } from "@/types/Table";
import { ReactNode } from "react";

type TableProps = {
    type: TableType;
    row: TableRow;
    children: ReactNode;
    className?: string;
};

const Table: React.FC<TableProps> = ({ type, row, children, className }) => {
    // helper functions
    const getClassName = () => {
        let newClassName = "table";

        switch (type) {
            case TableType.RESUME:
                if (row === TableRow.TOP) {
                    newClassName += " table--resume_top";
                } else if (row === TableRow.MIDDLE) {
                    newClassName += " table--resume_middle";
                } else if (row === TableRow.BOTTOM) {
                    newClassName += " table--resume_bottom";
                }
                break;
            case TableType.CREDENTIAL:
                if (row === TableRow.TOP) {
                    newClassName += " table--credential_top";
                } else if (row === TableRow.MIDDLE) {
                    newClassName += " table--credential_middle";
                } else if (row === TableRow.BOTTOM) {
                    newClassName += " table--credential_bottom";
                }
                break;
            case TableType.ARCHIVED:
                if (row === TableRow.TOP) {
                    newClassName += " table--resume_top";
                } else if (row === TableRow.MIDDLE) {
                    newClassName += " table--resume_middle";
                } else if (row === TableRow.BOTTOM) {
                    newClassName += " table--resume_bottom";
                }
                break;
            default:
                break;
        }

        if (className) {
            newClassName += " " + className;
        }

        return newClassName;
    };

    return <div className={getClassName()}>{children}</div>;
};

export default Table;
