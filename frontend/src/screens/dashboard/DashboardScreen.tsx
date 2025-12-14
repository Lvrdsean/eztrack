import Table from "@/components/table/Table";
import "./DashboardScreen.scss";
import Navbar from "@/components/navbar/Navbar";
import { TableRow, TableType } from "@/types/Table";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Filter from "@/assets/svg/Filter";
import { useState } from "react";
import Arrow from "@/assets/svg/Arrow";
import { dashboardTableData } from "@/types/DashboardTableData";
import { ModalType } from "@/types/Modal";
import AddApplicationModal from "@/screens/dashboard/components/AddApplicationModal";
import AddApplicationSuccessModal from "@/screens/dashboard/components/AddApplicationSuccessModal";

const DashboardScreen = () => {
    // state
    const [showFilters, setShowFilters] = useState(false);
    const [activePage, setActivePage] = useState(1);
    const [jobLink, setJobLink] = useState("");
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);

    // constants
    const ROWS_PER_PAGE = 13; // change to smaller number to see across pages

    const startIndex = (activePage - 1) * ROWS_PER_PAGE;
    const endIndex = startIndex + ROWS_PER_PAGE;

    const rows = dashboardTableData.slice(startIndex, endIndex);

    // event handlers
    const handleShowFilters = () => {
        setShowFilters(!showFilters);
    };

    return (
        <div className="dashboard__screen">
            <Navbar />
            <div className="dashboard__container">
                {activeModal === ModalType.ADD_APPLICATION && (
                    <AddApplicationModal
                        jobLink={jobLink}
                        setJobLink={setJobLink}
                        onSuccess={() =>
                            setActiveModal(ModalType.ADD_APPLICATION_SUCCESS)
                        }
                        onClose={() => setActiveModal(null)}
                    />
                )}

                {activeModal === ModalType.ADD_APPLICATION_SUCCESS && (
                    <AddApplicationSuccessModal
                        onClose={() => setActiveModal(null)}
                    />
                )}
                <div className="dashboard__left">
                    <Table type={TableType.DEFAULT} row={TableRow.TOP}>
                        <p className="resumes__label">Date</p>
                        <p className="resumes__label">Company Name</p>
                        <p className="resumes__label">Position</p>
                        <p className="resumes__label">Location</p>
                        <p className="resumes__label">Salary</p>
                        <p className="resumes__label">Status</p>
                    </Table>
                    {rows.map((row, index) => {
                        const isLastRow =
                            index === ROWS_PER_PAGE - 1 &&
                            rows.length === ROWS_PER_PAGE;
                        return (
                            <Table
                                key={`row-${index}`}
                                type={TableType.DEFAULT}
                                row={
                                    isLastRow
                                        ? TableRow.BOTTOM
                                        : TableRow.MIDDLE
                                }
                            >
                                <p className="resumes__content">{row.date}</p>
                                <p className="resumes__content">
                                    {row.company}
                                </p>
                                <p className="resumes__content">
                                    {row.position}
                                </p>
                                <p className="resumes__content">
                                    {row.location}
                                </p>
                                <p className="resumes__content">{row.salary}</p>
                                <p className="resumes__content">{row.status}</p>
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
                                row={
                                    isLastRow
                                        ? TableRow.BOTTOM
                                        : TableRow.MIDDLE
                                }
                            >
                                <p className="resumes__content">N/A</p>
                                <p className="resumes__content">N/A</p>
                                <p className="resumes__content">N/A</p>
                                <p className="resumes__content">N/A</p>
                                <p className="resumes__content">N/A</p>
                                <p className="resumes__content">N/A</p>
                            </Table>
                        );
                    })}
                </div>
                <div className="dashboard__right">
                    <div className="dashboard__buttons">
                        <Button
                            type={ButtonType.BLUE}
                            onClick={() =>
                                setActiveModal(ModalType.ADD_APPLICATION)
                            }
                        >
                            Add Application
                        </Button>
                        <Button
                            type={ButtonType.BLUE}
                            onClick={handleShowFilters}
                        >
                            <Filter />
                        </Button>
                    </div>
                    {showFilters && (
                        <div className="dashboard__filters">
                            <Button
                                type={ButtonType.ALTERNATE_BLUE}
                                onClick={() => {}}
                            >
                                Date
                            </Button>
                            <Button type={ButtonType.GRAY} onClick={() => {}}>
                                Company Name
                            </Button>
                            <Button type={ButtonType.INDIGO} onClick={() => {}}>
                                Position
                            </Button>
                            <Button
                                type={ButtonType.ALTERNATE_BLUE}
                                onClick={() => {}}
                            >
                                Location
                            </Button>
                            <Button type={ButtonType.GRAY} onClick={() => {}}>
                                Salary
                            </Button>
                            <Button type={ButtonType.INDIGO} onClick={() => {}}>
                                Status
                            </Button>
                        </div>
                    )}
                </div>
                <div className="dashboard__bottom">
                    <div className="dashboard__pagination_container">
                        <div className="dashboard__pagination">
                            <Button
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                <Arrow />
                            </Button>
                            <Button
                                className="dashboard__pagination_text--gray"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                Prev 10
                            </Button>
                            <Button
                                className={
                                    activePage === 1
                                        ? "dashboard__pagination_text active"
                                        : "dashboard__pagination_text--gray"
                                }
                                type={ButtonType.TRANSPARENT}
                                onClick={() => setActivePage(1)}
                            >
                                1
                            </Button>

                            <Button
                                className={
                                    activePage === 2
                                        ? "dashboard__pagination_text active"
                                        : "dashboard__pagination_text--gray"
                                }
                                type={ButtonType.TRANSPARENT}
                                onClick={() => setActivePage(2)}
                            >
                                2
                            </Button>
                            <Button
                                className={
                                    activePage === 3
                                        ? "dashboard__pagination_text active"
                                        : "dashboard__pagination_text--gray"
                                }
                                type={ButtonType.TRANSPARENT}
                                onClick={() => setActivePage(3)}
                            >
                                3
                            </Button>
                            <Button
                                className={
                                    activePage === 4
                                        ? "dashboard__pagination_text active"
                                        : "dashboard__pagination_text--gray"
                                }
                                type={ButtonType.TRANSPARENT}
                                onClick={() => setActivePage(4)}
                            >
                                4
                            </Button>
                            <Button
                                className={
                                    activePage === 5
                                        ? "dashboard__pagination_text active"
                                        : "dashboard__pagination_text--gray"
                                }
                                type={ButtonType.TRANSPARENT}
                                onClick={() => setActivePage(5)}
                            >
                                5
                            </Button>
                            <Button
                                className="dashboard__pagination_text--gray"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                Next 10
                            </Button>
                            <Button
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                <Arrow className="dashboard__arrow" />
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardScreen;
