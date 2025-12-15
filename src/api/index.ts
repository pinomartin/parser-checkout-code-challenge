const BASE_URL = "https://api.sandbox.checkout.com";
const TOKEN_API_URL = `${BASE_URL}/tokens`;
const PAYMENT_API_URL = `${BASE_URL}/payments`;

const getToken = async ({
  number,
  expiry_month,
  expiry_year,
  cvv,
}: {
  number: string;
  expiry_month: number;
  expiry_year: number;
  cvv: string;
}) => {
  const response = await fetch(TOKEN_API_URL, {
    method: "POST",
    body: JSON.stringify({
      type: "card",
      number,
      expiry_month,
      expiry_year,
      cvv,
    }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.EXPO_PUBLIC_CHECKOUT_SANDBOX_PUBLIC_KEY}`,
    },
  });
  const data = await response.json();
  const token = data.token;
  return token;
};

const paymentBody = {
  source: {
    type: "token",
    token: "",
  },
  amount: 6540,
  currency: "GBP",
  "3ds": {
    enabled: true,
  },
  success_url: "checkoutchallenge://resultpayment/success",
  failure_url: "checkoutchallenge://resultpayment/failure",
};

const createPayment = async ({ token }: { token: string }) => {
  const response = await fetch(PAYMENT_API_URL, {
    method: "POST",
    body: JSON.stringify({
      ...paymentBody,
      source: {
        ...paymentBody.source,
        token,
      },
    }),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.EXPO_PUBLIC_CHECKOUT_SANDBOX_PRIVATE_KEY}`,
    },
  });
  const data = await response.json();
  return data;
};
export { getToken, createPayment };
