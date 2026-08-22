import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { otp_verify } from "../services/api.js";

function Otp() {
    const [otp, setOtp] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const email = sessionStorage.getItem("verification_email");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (otp.length !== 6) {
            setMessage("Please enter a 6-digit OTP");
            return;
        }

        setMessage("");
        setLoading(true);

        try {
            const result = await otp_verify(email, otp);
            const data = await result.json();

            if (!result.ok) {
                throw new Error(data.message);
            }

            setMessage(data.message);

            console.log("OTP verified successfully");

        } catch (error) {
            console.log("OTP verification failed:", error);
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f5f3ef] text-black">

            {/* Header */}
            <header className="flex items-center justify-between px-6 md:px-12 py-6 border-b border-black/10">

                <button
                    onClick={() => window.history.back()}
                    className="flex items-center gap-2 text-sm hover:opacity-60 transition"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <h1 className="text-2xl md:text-3xl tracking-[0.25em] font-semibold">
                    URBANOVA
                </h1>

                <div className="w-16 md:w-20" />

            </header>

            {/* OTP Section */}
            <main className="min-h-[calc(100vh-89px)] flex items-center justify-center px-6">

                <div className="w-full max-w-md">

                    {/* Heading */}
                    <div className="text-center mb-10">

                        <p className="text-xs tracking-[0.3em] uppercase text-black/50 mb-3">
                            Verification
                        </p>

                        <h2 className="text-4xl md:text-5xl font-light tracking-tight">
                            Verify Email
                        </h2>

                        <p className="mt-4 text-sm text-black/50">
                            Enter the 6-digit code sent to
                        </p>

                        <p className="text-sm font-medium mt-1">
                            {email || "your email"}
                        </p>

                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit}>

                        <label className="block text-xs uppercase tracking-[0.2em] mb-3">
                            Verification Code
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={otp}
                            onChange={(e) => {
                                const value = e.target.value
                                    .replace(/\D/g, "");

                                setOtp(value);
                            }}
                            placeholder="000000"
                            className="w-full bg-transparent border-b border-black/30 py-4 text-center text-3xl tracking-[0.5em] outline-none focus:border-black transition placeholder:text-black/20"
                        />

                        {/* Message */}
                        {message && (
                            <p className="text-sm text-center mt-5">
                                {message}
                            </p>
                        )}

                        {/* Verify button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="group w-full bg-black text-white py-4 mt-7 flex items-center justify-center gap-3 hover:bg-black/80 transition disabled:opacity-50"
                        >
                            <span>
                                {loading
                                    ? "Verifying..."
                                    : "Verify Email"}
                            </span>

                            {!loading && (
                                <ArrowRight
                                    size={18}
                                    className="group-hover:translate-x-1 transition-transform"
                                />
                            )}
                        </button>

                    </form>

                    {/* Resend */}
                    <div className="text-center mt-8">

                        <p className="text-sm text-black/50">
                            Didn't receive the code?
                        </p>

                        <button
                            type="button"
                            className="mt-2 text-sm underline underline-offset-4 hover:opacity-50 transition"
                            onClick={() => {
                                console.log("Resend OTP");
                            }}
                        >
                            Resend OTP
                        </button>

                    </div>

                </div>

            </main>
        </div>
    );
}

export default Otp;