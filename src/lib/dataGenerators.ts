import { faker } from "@faker-js/faker";
import type { AddressData } from "@/components/AddressCard";
import type { PersonData } from "@/components/PersonCard";
import type { FinanceData } from "@/components/FinanceCard";
import type { InternetData } from "@/components/InternetCard";

export const generateAddress = (countryLabel: string): AddressData => {
  return {
    fullName: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    country: countryLabel,
    company: faker.company.name(),
  };
};

export const generatePerson = (): PersonData => {
  const birthDate = faker.date.birthdate({ min: 18, max: 80, mode: 'age' });
  const age = new Date().getFullYear() - birthDate.getFullYear();
  
  return {
    fullName: faker.person.fullName(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    gender: faker.person.sex(),
    dateOfBirth: birthDate.toLocaleDateString(),
    age: age,
    jobTitle: faker.person.jobTitle(),
    bio: faker.person.bio(),
  };
};

export const generateFinance = (): FinanceData => {
  return {
    cardNumber: faker.finance.creditCardNumber(),
    cardType: faker.finance.creditCardIssuer(),
    cvv: faker.finance.creditCardCVV(),
    expiryDate: `${faker.number.int({ min: 1, max: 12 }).toString().padStart(2, '0')}/${faker.number.int({ min: 25, max: 35 })}`,
    iban: faker.finance.iban(),
    bic: faker.finance.bic(),
    accountNumber: faker.finance.accountNumber(),
    currency: `${faker.finance.currencyCode()} - ${faker.finance.currencyName()}`,
    amount: faker.finance.amount({ min: 100, max: 10000, dec: 2, symbol: '$' }),
  };
};

export const generateInternet = (): InternetData => {
  return {
    email: faker.internet.email(),
    username: faker.internet.username(),
    password: faker.internet.password({ length: 16, memorable: false }),
    domainName: faker.internet.domainName(),
    url: faker.internet.url(),
    ipv4: faker.internet.ipv4(),
    ipv6: faker.internet.ipv6(),
    userAgent: faker.internet.userAgent(),
    macAddress: faker.internet.mac(),
  };
};

export const exportToJSON = (data: any[], filename: string) => {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const exportToCSV = (data: any[], filename: string) => {
  if (data.length === 0) return;
  
  const headers = Object.keys(data[0]);
  const csvRows = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header]?.toString() || '';
        return `"${value.replace(/"/g, '""')}"`;
      }).join(',')
    )
  ];
  
  const csv = csvRows.join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}-${Date.now()}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
