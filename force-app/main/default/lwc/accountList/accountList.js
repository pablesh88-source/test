import { LightningElement, wire } from 'lwc';
import getAccountList from '@salesforce/label/c.getAccountList'; // Standard way to reference labels, but here we reference the apex method
import GET_ACCOUNTS from '@salesforce/apex/AccountController.getAccountList';

const COLUMNS = [
    { label: 'Account Name', fieldName: 'Name', type: 'text' },
    { label: 'Industry', fieldName: 'Industry', type: 'text' },
    { label: 'Type', fieldName: 'Type', type: 'text' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' }
];

export default class AccountList extends LightningElement {
    columns = COLUMNS;

    @wire(GET_ACCOUNTS)
    accounts;
}