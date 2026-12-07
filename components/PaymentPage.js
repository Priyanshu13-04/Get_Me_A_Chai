"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { fetchuser, fetchpayments, initiate } from '@/actions/useractions'
import { useSearchParams, useRouter } from 'next/navigation'
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const DEFAULT_COVER = "/default-cover.png";
const DEFAULT_PROFILE = "/avatar.gif";

const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({ name: "", message: "", amount: "" });
    const [currentUser, setcurrentUser] = useState({});
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(false);
    const searchParams = useSearchParams();
    const router = useRouter();

    useEffect(() => {
        getData();
    }, [username]);

    useEffect(() => {
        if (searchParams.get("paymentdone") === "true") {
            toast.success('Thanks for your donation!', {
                position: "top-right",
                autoClose: 5000,
                theme: "light",
                transition: Bounce,
            });
            router.replace(`/${username}`);
        }
    }, [searchParams, username, router]);

    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value });
    }

    const getData = async () => {
        let u = await fetchuser(username);
        if (u) setcurrentUser(u);
        let dbpayments = await fetchpayments(username);
        setPayments(dbpayments || []);
    }

    const pay = async (amount) => {
        if (paymentform.name.trim().length < 3) {
            toast.error("Please enter a name (at least 3 characters).");
            return;
        }
        if (paymentform.message.trim().length < 4) {
            toast.error("Please enter a message (at least 4 characters).");
            return;
        }
        if (!amount || Number.isNaN(amount) || amount < 100) {
            toast.error("Please enter a valid amount (minimum ₹1).");
            return;
        }
        if (!window.Razorpay) {
            toast.error("Razorpay SDK is still loading. Please wait a second and try again.");
            return;
        }
        if (!currentUser?.razorpayid) {
            toast.error("This creator hasn't added their Razorpay Key ID in the Dashboard yet.");
            return;
        }

        const payload = {
            name: paymentform.name.trim(),
            message: paymentform.message.trim(),
        };

        try {
            setLoading(true);
            let a = await initiate(amount, username, payload);
            if (!a || !a.id) {
                toast.error(a?.error || "Failed to create Razorpay order. Check your Razorpay keys.");
                return;
            }

            const baseUrl = process.env.NEXT_PUBLIC_URL || window.location.origin;

            var options = {
                key: currentUser.razorpayid.trim(),
                amount: amount,
                currency: "INR",
                name: "Get Me A Chai",
                description: `Support ${username}`,
                order_id: a.id,
                callback_url: `${baseUrl}/api/razorpay`,
                prefill: {
                    name: payload.name,
                },
                theme: {
                    color: "#3399cc"
                }
            };

            var rzp1 = new window.Razorpay(options);
            rzp1.on('payment.failed', function (response) {
                toast.error(response.error?.description || "Payment failed.");
            });
            rzp1.open();
        } catch (err) {
            console.error("Payment error:", err);
            toast.error(err.message || "Unable to initiate payment. Check terminal logs.");
        } finally {
            setLoading(false);
        }
    }

    const isFormInvalid = paymentform.name.trim().length < 3 || paymentform.message.trim().length < 4;

    const coverSrc = currentUser?.coverpic?.trim() ? currentUser.coverpic.trim() : DEFAULT_COVER;
    const profileSrc = currentUser?.profilepic?.trim() ? currentUser.profilepic.trim() : DEFAULT_PROFILE;

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

            <div className='cover w-full bg-slate-900 relative'>
                <img
                    className='object-cover object-[50%_57%] w-full h-48 md:h-[300px] shadow-blue-700 shadow-sm'
                    src={coverSrc}
                    onError={(e) => { e.currentTarget.src = DEFAULT_COVER; }}
                    alt="Cover"
                />
                <div className='absolute -bottom-20 right-[33%] md:right-[46%] border-white overflow-hidden border-2 rounded-full size-36 bg-slate-800'>
                    <img
                        className='rounded-full object-cover size-36'
                        width={128}
                        height={128}
                        src={profileSrc}
                        onError={(e) => { e.currentTarget.src = DEFAULT_PROFILE; }}
                        alt="Profile"
                    />
                </div>
            </div>

            <div className="info flex justify-center items-center mt-24 pb-16 flex-col gap-2 text-white">
                <div className='font-bold text-lg'>@{username}</div>
                <div className='text-slate-400'>Lets help {username} get a chai!</div>
                <div className='text-slate-400'>
                    {payments.length} Payments . ₹{payments.reduce((a, b) => a + b.amount, 0)} raised
                </div>

                <div className="payment flex gap-3 w-[80%] mt-11 flex-col md:flex-row">
                    <div className="supporters w-full md:w-1/2 bg-slate-900 rounded-lg text-white px-2 md:p-10">
                        <h2 className='text-2xl font-bold my-5'>Top 10 Supporters</h2>
                        <ul className='mx-5 text-lg'>
                            {payments.length === 0 && <li>No payments yet</li>}
                            {payments.map((p, i) => (
                                <li key={p._id || i} className='my-4 flex gap-2 items-center'>
                                    <img width={33} src="/avatar.gif" alt="user avatar" />
                                    <span>
                                        {p.name} donated <span className='font-bold'>₹{p.amount}</span> with a message "{p.message}"
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="makePayment w-full md:w-1/2 bg-slate-900 rounded-lg text-white px-2 md:p-10">
                        <h2 className='text-2xl font-bold my-5'>Make a Payment</h2>
                        <form autoComplete="off" onSubmit={(e) => e.preventDefault()} className='flex gap-2 flex-col'>
                            <input
                                onChange={handleChange}
                                value={paymentform.name}
                                name='name'
                                type="search"
                                autoComplete='one-time-code'
                                autoCorrect='off'
                                autoCapitalize='off'
                                spellCheck={false}
                                data-lpignore="true"
                                data-form-type="other"
                                className='payment-input w-full p-3 rounded-lg bg-slate-800 text-white outline-none'
                                placeholder='Enter Name (min 3 chars)'
                            />
                            <input
                                onChange={handleChange}
                                value={paymentform.message}
                                name='message'
                                type="search"
                                autoComplete='one-time-code'
                                autoCorrect='off'
                                autoCapitalize='off'
                                spellCheck={false}
                                data-lpignore="true"
                                data-form-type="other"
                                className='payment-input w-full p-3 rounded-lg bg-slate-800 text-white outline-none'
                                placeholder='Enter Message (min 4 chars)'
                            />
                            <input
                                onChange={handleChange}
                                value={paymentform.amount}
                                name="amount"
                                type="number"
                                min="1"
                                autoComplete='one-time-code'
                                data-lpignore="true"
                                data-form-type="other"
                                className='payment-input w-full p-3 rounded-lg bg-slate-800 text-white outline-none'
                                placeholder='Enter Amount (₹)'
                            />

                            <button
                                onClick={() => pay(Number.parseInt(paymentform.amount, 10) * 100)}
                                disabled={loading || isFormInvalid || !paymentform.amount}
                                type="button"
                                className="text-white bg-gradient-to-br from-purple-900 to-blue-900 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? "Processing..." : "Pay"}
                            </button>
                        </form>

                        <div className='flex flex-col md:flex-row gap-2 mt-5'>
                            <button disabled={loading || isFormInvalid} className='bg-slate-800 p-3 rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed' onClick={() => pay(1000)}>Pay ₹10</button>
                            <button disabled={loading || isFormInvalid} className='bg-slate-800 p-3 rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed' onClick={() => pay(2000)}>Pay ₹20</button>
                            <button disabled={loading || isFormInvalid} className='bg-slate-800 p-3 rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed' onClick={() => pay(3000)}>Pay ₹30</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage
