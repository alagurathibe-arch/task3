import { Injectable } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { User } from './user.interface';

@Injectable()
export class AuthService {

users: User[] = [];

validateUser(profile: any): User {

let user = this.users.find(u => u.googleId === profile.id);

if (!user) {

user = {
id: this.users.length + 1,
googleId: profile.id,
name: profile.displayName,
role: null
};

this.users.push(user);

}

return user;

}

login(user: User) {

const token = jwt.sign(user, "secret");

return {
access_token: token
};

}

}