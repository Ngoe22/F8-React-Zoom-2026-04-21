import type {Product} from "../../../utils/Types"
import {memo} from "react";
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';


const TableField = [
    { Htext : "ID" , field: "id"  },
    { Htext : "Name" , field: "name" },
    {
        Htext : "Date" ,
        field: "timeStamp"  ,
        format : (timeStamp:number| string) => new Date(timeStamp).toLocaleString("vi-VN") },
    {
        Htext : "Price" ,
        field: "price" ,
        format : (price:number| string)=> price.toLocaleString()
    },
    { Htext : "Status" , field: "status"  },
]

const statusStyle = {
    common: {
        borderRadius: "5px",
        fontSize: "18px",
        fontWeight: "bold",
        padding: "10px 15px" ,
        backgroundColor: "rgb(234 234 234 / 0.2)",
        boxShadow: "-1px 1px 3px 1px rgba(0,0,0,0.2)",
    },
    success: {
        color: "rgb(52 168 83 / 0.8)",
    },
    pending:{
        color: "rgb(251 188 5 / 0.8)",
    },
    cancel:{
        color: "rgb(234 67 53 / 0.8)",
    },
}

//  ===============================================

interface OrderRowProps {
    item: Product;
}

function OrderRow  ({item  }:OrderRowProps)   {
    console.log("OrderRow run")
    return (
        <TableRow >
            {TableField.map( (e) => {

                const ordColor = e.field === "status"
                    ? {  ...statusStyle[`common`] , ...statusStyle[item.status]  }
                    : undefined ;

                return <TableCell key={ e.field} >
                    <span  style={ ordColor } >
                        {e.format ?  e.format( item[e.field] )  :  item[e.field]  }
                    </span>
                </TableCell>
            } )}
        </TableRow>
    )
}

export default memo(OrderRow);

