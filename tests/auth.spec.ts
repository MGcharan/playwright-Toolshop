import{test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { generateUser } from '../test-date/users'

let testUsers=generateUser()
console.log(testUsers,"user..")

test.describe('search product',()=>{
    test ('TC005 - Search and add to cart',async({page})=>{
    await page.goto('/')
  await page.getByTestId('search-query').fill('hammer')
  await page.getByTestId('search-submit').click()
  await expect(page.getByTestId('product-name').first()).toBeVisible()

  // Step 2: 3rd product click
  await page.getByTestId('product-name').nth(2).click()
  await expect(page.getByTestId('add-to-cart')).toBeVisible()

  // Step 3: Quantity increase + add to cart
  await page.getByTestId('increase-quantity').click()
  await page.getByTestId('increase-quantity').click()
  await page.getByTestId('add-to-cart').click()
  await expect(page.getByTestId('cart-quantity')).toHaveText('3')

  })

  test('TC007 - Cart page verify',async({page})=>{
          await page.goto('/')
          await page.getByTestId('product-name').nth(5).click()
          await expect(page.getByTestId('add-to-cart')).toBeVisible()
          await page.getByTestId('increase-quantity').click()
          await page.getByTestId('add-to-cart').click()
          await expect(page.getByTestId('cart-quantity')).toHaveText('2')
           await page.getByTestId('nav-cart').click()
          await expect(page).toHaveURL('/checkout')
          await expect(page.getByTestId('product-title')).toBeVisible()
          await page.getByTestId('proceed-1').click()
  })

  test('TC008-checkout with login',async({page})=>{
    await page.goto('/')
   await page.getByTestId('product-name').nth(5).click()
    await expect(page.getByTestId('add-to-cart')).toBeVisible()
    await page.getByTestId('add-to-cart').click()
    await page.getByTestId('nav-cart').click()
    await expect(page).toHaveURL('/checkout')
    await expect(page.getByTestId('product-title')).toBeVisible()
    await page.getByTestId('proceed-1').click()
     await expect(page).toHaveURL('/checkout')
    const loginPage = new LoginPage(page)
   await loginPage.email('customer@practicesoftwaretesting.com')
   await loginPage.password('welcome01')
     await loginPage.LoginButton()
    await page.getByTestId('proceed-2').click()
   await page.getByTestId('country').selectOption('IN')
   await page.waitForTimeout(1000)
    await page.getByTestId('postal_code').fill('600001')
    await page.getByTestId('city').fill(testUsers.city)
    await page.getByTestId('state').fill(testUsers.state)
    await page.getByTestId('house_number').fill(testUsers.houseNumber) 
    await page.getByTestId('street').fill(testUsers.street)
     await page.screenshot({path:'debaug-process.png',fullPage:true})
    await page.getByTestId('proceed-3').click()
    


  })

  test('TC009-payment check',async({page})=>{
    await page.goto('/')
    await page.getByTestId('product-name').nth(5).click()
    await expect(page.getByTestId('add-to-cart')).toBeVisible()
    await page.getByTestId('add-to-cart').click()
    await page.getByTestId('nav-cart').click()
    await expect(page).toHaveURL('/checkout')
    await expect(page.getByTestId('product-title')).toBeVisible()
    await page.getByTestId('proceed-1').click()
     await expect(page).toHaveURL('/checkout')
    const loginPage = new LoginPage(page)
   await loginPage.email('customer@practicesoftwaretesting.com')
   await loginPage.password('welcome01')
     await loginPage.LoginButton()
    await page.getByTestId('proceed-2').click()
   
   await page.getByTestId('country').selectOption('IN')
   await page.waitForTimeout(1000)
    await page.getByTestId('postal_code').fill('600001')
    await page.getByTestId('city').fill(testUsers.city)
    await page.getByTestId('state').fill(testUsers.state)
    await page.getByTestId('house_number').fill(testUsers.houseNumber) 
    await page.getByTestId('street').fill(testUsers.street)
     await page.screenshot({path:'debaug-process.png',fullPage:true})
    await page.getByTestId('proceed-3').click()
    await page.getByTestId('payment-method').selectOption({ index: 2 })
    await page.getByTestId('finish').click()
     await expect(page.getByTestId('payment-success-message')).toBeVisible()
   
    
  })

})