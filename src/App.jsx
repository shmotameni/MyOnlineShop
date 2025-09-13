import React, { Component } from 'react';
import Navbar from './Component/navbar';
import Product from './Component/Product';
import ShoppingCard from "./Component/ShoppingCard";

class App extends Component {
    state = { 
        items:[]
     } 

    addItem =(amount, name, price)=>{
     let currentItems = this.state.items;

     let existingware  = this.state.items.find(item => item.name == name);
     if(existingware)
     {
        existingware.amount++;
        existingware.price = existingware.price * 2;
     }
     else{
     currentItems.push({
        amount, name, price
     });
    }
        this.setState({items:currentItems})
        console.log(this.state);
    }
    render() {
        return <React.Fragment>
            <Navbar/>
            <div className="main-container">
            <div className="product-container">
                <Product onAdd ={()=>this.addItem(1, 'Zeyton',45)} image="1.png" title="Zeyton" description="This is sabas bird."/>
                <Product onAdd ={()=>this.addItem(1, 'Toti',30)} image="2.jpg" title="Toti" description="This is Total bird."/>
                <Product onAdd ={()=>this.addItem(1, 'Peste',45)} image="3.jpg" title="Peste" description="This is pardiss bird."/>
                <Product onAdd ={()=>this.addItem(1, 'Nafas',40)} image="4.jpg" title="Nafas" description="This is sabas bird."/>
            </div>
            <ShoppingCard items={this.state.items}/>
            </div>
        </React.Fragment>
    }
}
 
export default App;