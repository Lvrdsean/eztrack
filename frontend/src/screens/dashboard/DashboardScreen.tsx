import Table from "@/components/navbar/components/Table";
import "./DashboardScreen.scss";
import Navbar from "@/components/navbar/Navbar";
import { TableRow, TableType } from "@/types/Table";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Filter from "@/assets/svg/Filter";
import { useState } from "react";
import Arrow from "@/assets/svg/Arrow";

const DashboardScreen = () => {
    // state
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div className="dashboard__screen">
            <Navbar />
            <div className="dashboard__container">
                <div className="dashboard__left">
                    <Table type={TableType.DEFAULT} row={TableRow.TOP}>
                        <p className="resumes__label">Date</p>
                        <p className="resumes__label">Company Name</p>
                        <p className="resumes__label">Position</p>
                        <p className="resumes__label">Location</p>
                        <p className="resumes__label">Salary</p>
                        <p className="resumes__label">Status</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Mitsubishi</p>
                        <p className="resumes__content">Graphic Designer</p>
                        <p className="resumes__content">Oklahoma City, OK</p>
                        <p className="resumes__content">$80,000</p>
                        <p className="resumes__content">Received</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Louis Vuitton</p>
                        <p className="resumes__content">Marketing Specialist</p>
                        <p className="resumes__content">New Orleans, LA</p>
                        <p className="resumes__content">$150,000</p>
                        <p className="resumes__content">Rejected</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Sony</p>
                        <p className="resumes__content">Production Assistant</p>
                        <p className="resumes__content">Newark, NJ</p>
                        <p className="resumes__content">$120,000</p>
                        <p className="resumes__content">Interviewing</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Google</p>
                        <p className="resumes__content">Solutions Manager</p>
                        <p className="resumes__content">San Francisco, CA</p>
                        <p className="resumes__content">$100,000</p>
                        <p className="resumes__content">Pending</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Meta</p>
                        <p className="resumes__content">Production Engineer</p>
                        <p className="resumes__content">Los Angeles, CA</p>
                        <p className="resumes__content">$200,000</p>
                        <p className="resumes__content">Saved</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Uber</p>
                        <p className="resumes__content">
                            Quality Assurance Tester
                        </p>
                        <p className="resumes__content">Cleveland, OH</p>
                        <p className="resumes__content">$150,000</p>
                        <p className="resumes__content">Applied</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Microsoft</p>
                        <p className="resumes__content">
                            Senior Project Manager
                        </p>
                        <p className="resumes__content">Fort Wayne, IN</p>
                        <p className="resumes__content">$230,000</p>
                        <p className="resumes__content">Rejected</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">
                            The Walt Disney Company
                        </p>
                        <p className="resumes__content">
                            Human Resources Manager
                        </p>
                        <p className="resumes__content">Philadelphia, PA</p>
                        <p className="resumes__content">$125,000</p>
                        <p className="resumes__content">Interviewing</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Mastercard</p>
                        <p className="resumes__content">Business Analyst</p>
                        <p className="resumes__content">Miami, FL</p>
                        <p className="resumes__content">$90,000</p>
                        <p className="resumes__content">Applied</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Lyft</p>
                        <p className="resumes__content">Founding Engineer</p>
                        <p className="resumes__content">Milwaukee, WI</p>
                        <p className="resumes__content">$290,000</p>
                        <p className="resumes__content">Received</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">IBM</p>
                        <p className="resumes__content">
                            Senior Software Engineer
                        </p>
                        <p className="resumes__content">New York City, NY</p>
                        <p className="resumes__content">$180,000</p>
                        <p className="resumes__content">Saved</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.MIDDLE}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Apple</p>
                        <p className="resumes__content">Junior iOS Developer</p>
                        <p className="resumes__content">Cupertino, CA</p>
                        <p className="resumes__content">$160,000</p>
                        <p className="resumes__content">Interviewing</p>
                    </Table>
                    <Table type={TableType.DEFAULT} row={TableRow.BOTTOM}>
                        <p className="resumes__content">01/24/2023</p>
                        <p className="resumes__content">Doordash</p>
                        <p className="resumes__content">Account Executive</p>
                        <p className="resumes__content">Atlanta, GA</p>
                        <p className="resumes__content">$210,000</p>
                        <p className="resumes__content">Applied</p>
                    </Table>
                </div>
                <div className="dashboard__right">
                    <div className="dashboard__buttons">
                        <Button
                            type={ButtonType.PRIMARY_BLUE}
                            onClick={() => {}}
                        >
                            Add Application
                        </Button>
                        <Button
                            type={ButtonType.PRIMARY_BLUE}
                            onClick={() => setShowFilters(!showFilters)}
                        >
                            <Filter />
                        </Button>
                    </div>
                    {showFilters && (
                        <div className="dashboard__filters">
                            <Button
                                type={ButtonType.PRIMARY}
                                onClick={() => {}}
                            >
                                Date
                            </Button>
                            <Button
                                type={ButtonType.PRIMARY}
                                onClick={() => {}}
                            >
                                Company Name
                            </Button>
                            <Button
                                type={ButtonType.PRIMARY}
                                onClick={() => {}}
                            >
                                Position
                            </Button>
                            <Button
                                type={ButtonType.PRIMARY}
                                onClick={() => {}}
                            >
                                Location
                            </Button>
                            <Button
                                type={ButtonType.PRIMARY}
                                onClick={() => {}}
                            >
                                Salary
                            </Button>
                            <Button
                                type={ButtonType.PRIMARY}
                                onClick={() => {}}
                            >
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
                                className="dashboard__pagination_text"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                1
                            </Button>
                            <Button
                                className="dashboard__pagination_text--gray"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                2
                            </Button>
                            <Button
                                className="dashboard__pagination_text--gray"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                3
                            </Button>
                            <Button
                                className="dashboard__pagination_text--gray"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
                            >
                                4
                            </Button>
                            <Button
                                className="dashboard__pagination_text--gray"
                                type={ButtonType.TRANSPARENT}
                                onClick={() => {}}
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
