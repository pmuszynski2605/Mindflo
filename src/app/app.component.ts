import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  scrollToSection(sectionId: string): void {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      console.log("section:"+sectionId);
    } else {
      console.error(`Element with id ${sectionId} not found.`);
    }
  }

  selectedOption: string = 'karnet'; // Domyślnie ustawiona opcja

  selectOption(option: string){
    this.selectedOption = option;
    
  }

  btnActive1:boolean=false;
  btnActive2:boolean=false;
  btnActive3:boolean=true;

  flag1:boolean=false;
  flag2:boolean=false;
  flag3:boolean=false;
  flag4:boolean=false;
  flag5:boolean=false;
  flag6:boolean=false;
  flag7:boolean=false;
  flag8:boolean=false;

  flag5_2:boolean=false;
  flag6_2:boolean=false;
  flag7_2:boolean=false;
  flag8_2:boolean=false;

  pick1(){
    this.btnActive1=true;
    this.btnActive2=false;
    this.btnActive3=false;
  }

  pick2(){
    this.btnActive2=true;
    this.btnActive1=false;
    this.btnActive3=false;
  }

  pick3(){
    this.btnActive3=true;
    this.btnActive2=false;
    this.btnActive1=false;
  }
  menuSwitch:boolean=false;

  showMenu(){
    this.menuSwitch=!this.menuSwitch;
  }
  showMore(){
    this.flag5_2=true;
    this.flag6_2=true;
    this.flag7_2=true;
    this.flag8_2=true;
  }

  showLess(){
    this.flag5_2=false;
    this.flag6_2=false;
    this.flag7_2=false;
    this.flag8_2=false;
  }

  navigateToExternalSite() {
    window.open('https://booksy.com/pl-pl/220338_mindflo_zdrowie_15608_poznan#ba_s=sr_1', '_blank');
  }




  title = 'mindflo';
}


