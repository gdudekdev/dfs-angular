import {Component, inject} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {MatIcon} from "@angular/material/icon";
import {BASE_CATEGORIES_SETTINGS, Category} from "../../types/category";
import {HttpClient} from "@angular/common/http";


@Component({
  selector: 'app-home',
    imports: [
        FormsModule,
        MatButton,
        MatIcon
    ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
    imageInput = '';
    categories : Category[] = []

    http = inject(HttpClient)

    async ngOnInit() {
        await this.loadSave()
    }

    loadSave(){
         (this.http.get('http://localhost:3000/categories')).subscribe(((value) => {
             console.log(value)
        }));

        const save = localStorage.getItem('save');

        if(save){
            this.categories = JSON.parse(save);
            return
        }

        this.save(BASE_CATEGORIES_SETTINGS);
    }

    save(categories : Category[] = this.categories ){
        localStorage.setItem('save', JSON.stringify(categories));
    }

    addImage() {
        if(this.imageInput.trim().length > 0) {
           this.categories[0].content.push(this.imageInput);
           this.imageInput = '';
        }
        this.save();
    }

    rankUp({categoryIndex, imageIndex}: {categoryIndex: number, imageIndex: number}){
        if(categoryIndex <= 0 ){
                return;
        }
        const imageUrl = this.categories[categoryIndex].content[imageIndex];

        this.categories[categoryIndex].content.splice(imageIndex, 1);
        this.categories[categoryIndex -1].content.push(imageUrl);

        this.save();
    }
    rankDown({categoryIndex, imageIndex}:{categoryIndex: number, imageIndex: number}){
        if(categoryIndex >= this.categories.length -1){
            return;
        }
        const imageUrl = this.categories[categoryIndex].content[imageIndex];

        this.categories[categoryIndex].content.splice(imageIndex, 1);
        this.categories[categoryIndex +1].content.push(imageUrl);

        this.save();
    }
    removeImage({categoryIndex, imageIndex}:{categoryIndex: number, imageIndex: number}){
        this.categories[categoryIndex].content.splice(imageIndex, 1);

        this.save();
    }
}

