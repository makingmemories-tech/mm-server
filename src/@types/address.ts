export interface Address {
    name: string;
    phoneNumber: {
        code: string;
        digits: string;
    };
    country: string;
    state: string;
    city: string;
    address: string;
    pincode: string;
}