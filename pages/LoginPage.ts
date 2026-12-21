import {Page} from '@playwright/test'


export class LoginPage {
    constructor(private page:Page){
    }
    async openPage(){
        await this.page.goto('/auth/login')
    }
    async email(email:string){
       await this.page.getByTestId('email').fill(email)
    }
    async password(password:string){
        await this.page.getByTestId('password').fill(password)
    }
    async LoginButton(){
          await this.page.getByTestId('login-submit').click()
    }
    
}