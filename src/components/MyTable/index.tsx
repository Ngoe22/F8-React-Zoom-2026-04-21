import type {Product} from "../../utils/Types"
import OrderRow  from "./OrderRow";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import {memo} from "react"

const TableField = [
    { Htext : "ID" , field: "id"  },
    { Htext : "Name" , field: "name" },
    { Htext : "Date" , field: "timeStamp" },
    { Htext : "Price" , field: "price" },
    { Htext : "Status" , field: "status" },
]

type MyTableProps = {
    data: Product[];
};

function MyTable ( {data} :MyTableProps ) {
    console.log(`Table run`)

    return (
        <Table  style={ {margin : "20px 0"} }>
            <TableHead>
                <TableRow style={{ background: "#f5f5f5" }}>
                    {TableField.map(
                        (e)=>
                            <TableCell key={e.field} >{e.Htext}</TableCell> )
                    }
                </TableRow>
            </TableHead>

            <TableBody>
                {data.map((item) =>  <OrderRow  key={item.id} item = {item} /> )}
            </TableBody>
        </Table>
    );
}

export default memo (MyTable);


// ============================ CSS ============================

