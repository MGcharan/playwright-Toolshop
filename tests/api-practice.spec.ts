import {test,expect} from '@playwright/test'

test.describe('Pratice e-commerce',()=>{
    let token:string
    let productId:string
    let cartId:string

    test('TC1: POST Register new user',async({request})=>{
        const response = await request.post('https://api.practicesoftwaretesting.com/users/register',{
            data:{
                  first_name: 'Ragu',
                    last_name: 'Kumar',
                     email: `raguu@yopmail.com`,
                    password: 'MySecure_98765!Qw!'
            }
        })
        
        // expect(response.status()).toBe(201)
        const body = await response.json()
        if(response.status()=== 201){
             expect(body.first_name).toBe('Ragu')
          expect(body.email).toBeTruthy()
  expect(body.id).toBeTruthy()
        }
        else{
            console.log(response.status(),"response..")
            expect(response.status(),`API Error :${JSON.stringify(body)}`).toBe(201)

        }
       
    
    })
})