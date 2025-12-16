import "./TableButtons.scss";
import { useState } from "react";
import { ModalType } from "@/types/Modal";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Filter from "@/assets/svg/Filter";

type TableButtonsProps = {
    setActiveModal: React.Dispatch<React.SetStateAction<ModalType | null>>;
};

const TableButtons: React.FC<TableButtonsProps> = ({ setActiveModal }) => {
    // state
    const [showFilters, setShowFilters] = useState(false);

    // event handlers
    const handleShowFilters = () => {
        setShowFilters(!showFilters);
    };

    return (
        <>
            <div className="table_buttons__buttons_container">
                <Button
                    type={ButtonType.BLUE}
                    onClick={() => setActiveModal(ModalType.ADD_APPLICATION)}
                >
                    Add Application
                </Button>
                <Button type={ButtonType.BLUE} onClick={handleShowFilters}>
                    <Filter />
                </Button>
            </div>
            {showFilters && (
                <div className="table_buttons__filters">
                    <Button type={ButtonType.ALTERNATE_BLUE} onClick={() => {}}>
                        Date
                    </Button>
                    <Button type={ButtonType.GRAY} onClick={() => {}}>
                        Company Name
                    </Button>
                    <Button type={ButtonType.INDIGO} onClick={() => {}}>
                        Position
                    </Button>
                    <Button type={ButtonType.ALTERNATE_BLUE} onClick={() => {}}>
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
        </>
    );
};

export default TableButtons;
