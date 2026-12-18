import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function GoogleLoginButton() {
  const navigate = useNavigate();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
    //   const response = await axiosInstance.post(
    //     "/auth/google/",
    //     {
    //       credential: credentialResponse.credential,
    //     }
    //   );

    //   const data = response.data.data;

    //   localStorage.setItem("access", data.access);
    //   localStorage.setItem("refresh", data.refresh);
    //   localStorage.setItem("name", data.name);
    //   localStorage.setItem("role", data.role);

      toast.success("Google login successful!");

      navigate("/", { replace: true });

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Google login failed. Please try again."
      );
    }
  };

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={() => toast.error("Google authentication failed.")}
      theme="outline"
      size="large"
      shape="rectangular"
      text="continue_with"
      width="320"
    />
  );
}

export default GoogleLoginButton;