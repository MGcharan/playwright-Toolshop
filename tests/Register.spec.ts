import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'


test.describe.serial('Register All testCases',()=>{
    const uniqueEmail = `ram_${Date.now()}@yopmail.com`
    console.log(uniqueEmail,"email...")
   test('TC001-Register with new users', async({page})=>{
  
    await page.goto('/auth/register')
    await page.getByRole('link',{name:'Sign in'}).click()
    await expect(page).toHaveURL(/login/)
     await page.getByRole('link',{name:'Register your account'}).click()
     await expect(page).toHaveURL(/register/)
   await expect(page.getByTestId('first-name')).toBeVisible()

  await page.getByTestId('first-name').fill('ram')
  await page.getByTestId('last-name').fill('kumar')
  await page.getByTestId('dob').fill('2000-12-17')
  await page.getByTestId('country').selectOption('India')
  await page.getByTestId('postal_code').fill('620001')
  await page.getByTestId('house_number').fill('45')
   await page.getByTestId('street').fill('Jeffry Crescent')
  await page.getByTestId('city').fill('Trichy')
 await page.getByTestId('state').fill('Tamilnadu')
  await page.getByTestId('phone').fill('9876543210')
   await page.getByTestId('email').fill(uniqueEmail)
    await page.getByTestId('password').fill('Customer_12345!')
  
     await page.getByRole('button', { name: 'Register' }).click()
   await page.waitForURL('**/auth/login', { timeout: 15000 })

    await expect(page).toHaveURL('/auth/login')
   
})

test('TC002-Register with duplicate users',async({page})=>{
   await page.goto('/auth/register') 
 await page.getByTestId('first-name').fill('Customers')
  await page.getByTestId('last-name').fill('Test')
  await page.getByTestId('dob').fill('1990-05-15')
  await page.getByTestId('country').selectOption('India')
 await page.getByTestId('house_number').fill('123 Main Road')
    await page.getByTestId('street').fill('Jeffry Crescent')
  await page.getByTestId('city').fill('Chennai')
  await page.getByTestId('state').fill('TN')
  await page.getByTestId('postal_code').fill('600001')
  await page.getByTestId('phone').fill('9876543210')
  await page.getByTestId('email').fill(uniqueEmail)
  await page.getByTestId('password').fill('Customer_12345!')

    await page.getByRole('button', { name: 'Register' }).click()
  await page.waitForTimeout(3000)
//   const bodyText = await page.locator('.alert').innerText()
// console.log('ERROR MSG:', bodyText)
  await expect(page.getByText('A customer with this email address already exists.')).toBeVisible({timeout:4000})

})

  test('TC003-Login with valid users',async({page})=>{
      const loginPage = new LoginPage(page)

    await loginPage.openPage()
    await loginPage.email(uniqueEmail)
    await loginPage.password('Customer_12345!')
    await loginPage.LoginButton()
     await page.waitForURL('**/account', { timeout: 15000 }) 
    await expect(page).toHaveURL('/account')
    // await expect(page.getByRole('heading', { name: /my account/i })).toBeVisible({ timeout: 15000 })
  })

  test('TC004-Login with invalid users',async({page})=>{
    const loginPage = new LoginPage(page)
       await loginPage.openPage()
   await loginPage.email(uniqueEmail)
   await loginPage.password('WrongPass_123!')
     await loginPage.LoginButton()
    await expect(page.getByText('Invalid email or password')).toBeVisible()
  })


})


