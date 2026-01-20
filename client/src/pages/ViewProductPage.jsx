import ViewProductSection from "../components/ViewProductSection";
import { UserDataProvider } from "../../contexts/useData";

function ViewProductPage() {
  return (
    <UserDataProvider>
      <ViewProductSection/>
    </UserDataProvider>
  );
}

export default ViewProductPage;
