import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';

@Controller('users')
export class UsersController {
    /*
    GET /users
    GET /user/:id
    POST /users
    PATCH /users/:id
    DELETE /users/:id
    */

    @Get()
    findAll(@Query('role')role?:'INTERN' | 'OPS' | 'ADMIN'){
        return[]
    }

    @Get(':id')
    findOne(@Param('id')id:String){
        return {id}
    }

    @Post()
    create(@Body() user:{}){
        return user
    }

    @Patch(':id')
    update(@Param('id')id:String,@Body() userUpdate:{}){
        return {id, ...userUpdate}
    }

    @Delete(':id')
    delete(@Param('id')id:String){
        return {id}
    }
}
