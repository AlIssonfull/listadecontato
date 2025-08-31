import express from 'express';
import { readFile, writeFile } from 'fs/promises';

const router=express.Router();
const dataSource='./data/list.txt';

router.post('/contato', async (req, res)=>{
    const { name }= req.body || {};

    if(!name || name.length<=2) {
         return res.json({ error:'Nome precisa de mais de 2 caracterias'});
    }

    let list:string[]=[];
            try{
                const data= await readFile(dataSource, { encoding:'utf-8'});
                list=data.split('\n');
            }catch (err){ }

    list.push(name);
    await writeFile(dataSource, list.join('\n'));

    res.status(201).json({ contato:name });
});

router.get('/contatos', async(req, res)=>{
    let list:string[]=[];
    try{
        const data= await readFile(dataSource, { encoding:'utf-8'});
        list=data.split('\n');
    }catch (err){ }

    res.json({ contatos: list});
});

router.delete('/contato', async (req, res)=>{
    const { name }=req.query;
     
    if(!name){
        return res.json({ error:'Precisa mandar um nome para deletar'});
    }

    let list:string[]=[];
    try{
        const data= await readFile(dataSource, { encoding:'utf-8'});
        list=data.split('\n');
    }catch (err){ }

    list=list.filter(item=>{
        if(item.toLowerCase() !== name.toLowerCase()){
            return true;
        }else{
            return false;
        }
    });

    await writeFile(dataSource, list.join('\n'));

    res.json({ contato: name });
});

export default router;