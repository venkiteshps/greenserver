// creating json server
const jsonserver=require('json-server')


// create pet server
const greenserver=jsonserver.create()

//router
const router=jsonserver.router('db.json')

//middleware
const middleware=jsonserver.defaults()

//port
const port=8000

greenserver.use(middleware)

greenserver.use(router)

greenserver.listen(port,()=>{
    console.log(`Green server started running in port ${port}`);
    
})
