import { useEffect } from "react";
import PageTop from "../../components/Global/PageTop";
import HomepageFeaturedPicker from "../../components/Menu-Item/HomepageFeaturedPicker";

const PAGE_TITLE = "Homepage Featured Items";

const HomepageFeaturedPage = () => {
  useEffect(() => {
    document.title = PAGE_TITLE;
  }, []);

  return (
    <div>
      <PageTop PAGE_TITLE={PAGE_TITLE} underline />
      <HomepageFeaturedPicker />
    </div>
  );
};

export default HomepageFeaturedPage;
