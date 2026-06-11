@IsTest
private class AccountControllerTest {
    @IsTest
    static void getAccounts_returnsAccounts() {
        Account testAccount = new Account(
            Name = 'Test Account',
            Type = 'Customer',
            Industry = 'Technology',
            Phone = '555-0100'
        );
        insert testAccount;

        Test.startTest();
        List<Account> results = AccountController.getAccounts();
        Test.stopTest();

        System.assertNotEquals(null, results, 'Results should not be null');
        System.assert(results.size() >= 1, 'At least one account should be returned');
        System.assertEquals('Test Account', results[0].Name, 'Account name should match');
    }
}
