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

        const appendRowClass = (prefix: string) => {
            if (row === TableRow.TOP) newClassName += ` ${prefix}_top`;
            else if (row === TableRow.MIDDLE)
                newClassName += ` ${prefix}_middle`;
            else if (row === TableRow.BOTTOM)
                newClassName += ` ${prefix}_bottom`;
        };

        switch (type) {
            case TableType.RESUME:
                appendRowClass("table--resume");
                break;
            case TableType.CREDENTIAL:
                appendRowClass("table--credential");
                break;
            case TableType.ARCHIVED:
                appendRowClass("table--resume");
                break;
            default: // TableType.DEFAULT
                appendRowClass("table--default");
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
