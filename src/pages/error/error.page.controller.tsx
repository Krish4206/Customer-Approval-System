import { useNavigate } from "react-router-dom";

export const useErrorPageController = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return {
    handleGoHome,
    handleGoBack,
  };
};
