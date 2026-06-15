import { BadRequestException, Injectable, NotFoundException, UnprocessableEntityException, } from '@nestjs/common'; //error handling
import { Not, Repository } from 'typeorm'; //toolbox for database operations: save(), find(), findOne(), delete() update(), create() etc
import { InjectRepository } from '@nestjs/typeorm';// gives the repository associated with this entity
import { Url } from './url.entity'; //the way the url is stored in the db
import { ShortenURLDto } from './dtos/url.dto';// how the shortened url is sent to the user, 
import { nanoid } from 'nanoid'; //used to generate a unique code for each url
import { isURL } from 'class-validator';//to check if the entered url is valid or not

@Injectable()//tells nestjs that this class is a provider and can be injected into other classes
export class UrlService {
    constructor(
        @InjectRepository(Url) //injects the repo associated with the url entity into the service, allowing the service to interact with the db
        private repo: Repository<Url>,//tells nestjs that this repo works with url entities
    ){}
    async shortenUrl(url: ShortenURLDto){ //url shortening function, takes in a ShortenURLDto object and returns a shortened url
        const{ longUrl }= url; 
        if(!isURL(longUrl)){
            throw new BadRequestException('invalid url');// throws error if the entered url is not valid
        }
        const urlCode= nanoid(10); //generates a 10 digit unique code for the url
        const baseURL= 'http://localhost:3000';
        try{
            let url = await this.repo.findOneBy({longUrl});//checks if the url already exists in the db, if it does, returns the existing shortened url
            if(url) return url.shortUrl; //if the url already exists in the db, returns the existing shortened url
            const shortUrl= `${baseURL}/${urlCode}`;    //creates the shortened url using the base url and the unique code
            url= this.repo.create({ //creates a new url entity using the long url, unique code and shortened url
                urlCode,
                longUrl,
                shortUrl,
            });

            this.repo.save(url);
            return url.shortUrl;
        } catch(error){
            console.log(error);
            throw new UnprocessableEntityException('server error'); //throws error if there is a server error
        }
    }
    async redirect(urlCode: string){ //url redirection function, takes in a urlCode and returns the long url associated with it
        try{
            const url =await this.repo.findOneBy({ urlCode });
                if(url) return url;
        } catch(error){
            console.log (error);
            throw new NotFoundException('url not found'); //throws error if the url is not found in the db
        }
    }
}
