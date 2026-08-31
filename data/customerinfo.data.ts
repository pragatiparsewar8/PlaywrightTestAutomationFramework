import{CustomerInfo} from './customerinfo.type'
import{faker} from '@faker-js/faker'

export function getCustomerInfo():CustomerInfo{
    return{
        name: faker.person.firstName(),
        email:faker.internet.email()
    }
}