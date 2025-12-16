import "./DashboardScreen.scss";
import { useState } from "react";
import Navbar from "@/components/navbar/Navbar";
import { ModalType } from "@/types/Modal";
import AddApplicationModal from "@/screens/dashboard/components/AddApplicationModal";
import AddApplicationSuccessModal from "@/screens/dashboard/components/AddApplicationSuccessModal";
import DashboardTable from "@/screens/dashboard/components/DashboardTable";
import TableButtons from "@/screens/dashboard/components/TableButtons";
import Pagination from "@/screens/dashboard/components/Pagination";

const DashboardScreen = () => {
    // state
    const [activePage, setActivePage] = useState(1);
    const [jobLink, setJobLink] = useState("");
    const [activeModal, setActiveModal] = useState<ModalType | null>(null);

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
                    <DashboardTable activePage={activePage} />
                </div>
                <div className="dashboard__right">
                    <TableButtons setActiveModal={setActiveModal} />
                </div>
                <div className="dashboard__bottom">
                    <Pagination
                        activePage={activePage}
                        setActivePage={setActivePage}
                    />
                </div>
            </div>
        </div>
    );
};

export default DashboardScreen;
