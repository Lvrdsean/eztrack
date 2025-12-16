import "./Pagination.scss";
import Button from "@/components/button/Button";
import { ButtonType } from "@/types/Button";
import Arrow from "@/assets/svg/Arrow";

type PaginationProps = {
    activePage: number;
    setActivePage: React.Dispatch<React.SetStateAction<number>>;
};

const Pagination: React.FC<PaginationProps> = ({
    activePage,
    setActivePage,
}) => {
    return (
        <div className="pagination__container">
            <div className="pagination__pagination">
                <Button type={ButtonType.TRANSPARENT} onClick={() => {}}>
                    <Arrow />
                </Button>
                <Button
                    className="pagination__pagination_text--gray"
                    type={ButtonType.TRANSPARENT}
                    onClick={() => {}}
                >
                    Prev 10
                </Button>
                <Button
                    className={
                        activePage === 1
                            ? "pagination__pagination_text"
                            : "pagination__pagination_text--gray"
                    }
                    type={ButtonType.TRANSPARENT}
                    onClick={() => setActivePage(1)}
                >
                    1
                </Button>
                <Button
                    className={
                        activePage === 2
                            ? "pagination__pagination_text"
                            : "pagination__pagination_text--gray"
                    }
                    type={ButtonType.TRANSPARENT}
                    onClick={() => setActivePage(2)}
                >
                    2
                </Button>
                <Button
                    className={
                        activePage === 3
                            ? "pagination__pagination_text"
                            : "pagination__pagination_text--gray"
                    }
                    type={ButtonType.TRANSPARENT}
                    onClick={() => setActivePage(3)}
                >
                    3
                </Button>
                <Button
                    className={
                        activePage === 4
                            ? "pagination__pagination_text"
                            : "pagination__pagination_text--gray"
                    }
                    type={ButtonType.TRANSPARENT}
                    onClick={() => setActivePage(4)}
                >
                    4
                </Button>
                <Button
                    className={
                        activePage === 5
                            ? "pagination__pagination_text"
                            : "pagination__pagination_text--gray"
                    }
                    type={ButtonType.TRANSPARENT}
                    onClick={() => setActivePage(5)}
                >
                    5
                </Button>
                <Button
                    className="pagination__pagination_text--gray"
                    type={ButtonType.TRANSPARENT}
                    onClick={() => {}}
                >
                    Next 10
                </Button>
                <Button type={ButtonType.TRANSPARENT} onClick={() => {}}>
                    <Arrow className="pagination__arrow" />
                </Button>
            </div>
        </div>
    );
};

export default Pagination;
