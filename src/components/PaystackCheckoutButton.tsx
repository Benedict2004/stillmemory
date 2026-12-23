"use client";

declare global {
    interface Window {
        PaystackPop?: {
            setup: (options: Record<string, unknown>) => { openIframe: () => void };
        };
    }
}

interface PaystackCheckoutButtonProps {
    email?: string;
    onSuccess: (reference: string) => void;
    label?: string;
    className?: string;
}

export function PaystackCheckoutButton({
    email = "customer@stillmemory.vercel.app",
    onSuccess,
    label = "Export HD Video — $19",
    className = "px-6 py-3 rounded-lg bg-black text-white font-medium hover:opacity-90 transition cursor-pointer",
}: PaystackCheckoutButtonProps) {
    const handlePay = () => {
        const publicKey = process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY;

        if (!publicKey) {
            alert("Paystack public key is missing. Check your .env.local or Vercel settings.");
            return;
        }

        if (!window.PaystackPop) {
            alert("Payment modal is still loading. Please try again in a second.");
            return;
        }

        const handler = window.PaystackPop.setup({
            key: publicKey,
            email,
            // Paystack expects the smallest currency unit (kobo for NGN).
            // 30000 NGN = 30000 * 100 kobo (roughly $19).
            amount: 30000 * 100,
            currency: "NGN",
            ref: `SM-${Date.now()}`,
            callback: (response: { reference: string }) => {
                onSuccess(response.reference);
            },
            onClose: () => {
                // User closed the modal without completing payment
            },
        });

        handler.openIframe();
    };

    return (
        <button type="button" onClick={handlePay} className={className}>
            {label}
        </button>
    );
}