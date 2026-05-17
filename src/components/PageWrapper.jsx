import ScrollToTop from "../utils/ScrollToTop";

const PageWrapper = ({ children }) => {
    return (
        <>
            <ScrollToTop />
            {children}
        </>
    );
};

export default PageWrapper;
