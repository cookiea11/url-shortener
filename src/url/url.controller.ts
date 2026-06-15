import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import { UrlService } from './url.service';
import { ShortenURLDto } from './dtos/url.dto';

@Controller()
export class UrlController {
    constructor(private service: UrlService){} //injects the url service into the controller, allowing the controller to use the service's methods

    @Post('shorten')
    shortenUrl(
        @Body()
        url: ShortenURLDto,
    ){
        return this.service.shortenUrl(url);
    }

    @Get(':code')
    async redirect(
        @Res() res,
        @Param('code')
        code: string,
    ){
        const url = await this.service.redirect(code);
        if (!url) {
            return res.status(404).send('URL not found');
        }
        return res.redirect(url.longUrl);
    }
}
