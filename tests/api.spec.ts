import {test,expect} from '@playwright/test'

test.describe.serial('API TESTING AND MOCKING',()=>{
    let productId:string

    // test.beforeAll(async({request})=>{
    //      const response=await request.get('https://api.practicesoftwaretesting.com/products')
    //        const body = await response.json()
    //     //  const randomIndex = Math.floor(Math.random() * body.data.length)
    //       productId= body.data || body
    // })
    test('TC010-GET all product',async({request})=>{
       const response = await request.get('https://api.practicesoftwaretesting.com/products')
        expect(response.status()).toBe(200)
        const body = await response.json()
        const products = body.data || body
        expect(products.length).toBeGreaterThan(0)
        // ✅ Save first product ID for next tests
        productId = products[0].id
    })
    test('TC011-GET SINGLE PRODUCT',async({request})=>{
        const response = await request.get(`https://api.practicesoftwaretesting.com/products/${productId}`)
        expect(response.status()).toBe(200)
        const body = await response.json()
        expect(body.name).toBeTruthy()
    })

    test('TC012-POST Register new user', async({request})=>{
  const response = await request.post('https://api.practicesoftwaretesting.com/users/register',{
    data:{
      first_name: 'TestUser',
      last_name: 'QA',
      email: `test_${Date.now()}@yopmail.com`,
      password: 'MySecure_98765!Qw'
    }
  })
  expect(response.status()).toBe(201)
  const body = await response.json()
  expect(body.first_name).toBe('TestUser')
  expect(body.id).toBeTruthy()
})

    test('TC0013-cart data method',async({request})=>{
        const loginRes = await request.post('https://api.practicesoftwaretesting.com/users/login',{
            data:{
                email:"customer@practicesoftwaretesting.com",
                password:"welcome01"
            }
        })
        const  {access_token}=await loginRes.json()
        const cartRes= await request.post('https://api.practicesoftwaretesting.com/carts',{
            headers:{Authorization: `Bearer ${access_token}`}
        })
        const cart =await cartRes.json()
        // console.log(cart,"cart..")
        // console.log(productId, "productId..")

        const addCart=await request.post(`https://api.practicesoftwaretesting.com/carts/${cart.id}`,{
            headers:{Authorization:`Bearer ${access_token}`},
            data:{
                product_id:productId,
                quantity:1
            }
        })
        // const body=await addCart.json()
        // console.log(body,"body..")
        expect(addCart.status()).toBe(200)
    })

    test('TC0014-mock api ',async({page})=>{
        await page.route('**/products',async(route)=>{
            await route.fulfill({
                status:200,
                contentType:'application/json',
                body:JSON.stringify({data:[]})
            })
           
        })
         await page.goto('/')
            await expect(page.getByText('There are no products found.')).toBeVisible()

    })

    test('TC0015-mock api abort ',async({page})=>{
        await page.route('**/*.{png,jpg,avif}',async(route)=>{
           await route.abort() 
           
        })
        await page.goto('/')
         await expect(page.getByTestId('product-name').first()).toBeVisible()

    })
})