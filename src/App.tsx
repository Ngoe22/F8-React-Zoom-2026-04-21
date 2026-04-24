import {useMemo, useState} from "react";
import   { Dayjs } from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

import getProducts from "./components/dataFrom"
import MyTable from "./components/MyTable";
import type { Product } from "./utils/Types"

import './App.css'

// =======================================================================

const data = getProducts(100)

function App() {

    const [ number, setNumber ] = useState(0);
    const [rangeS, setRangeS] = useState<Dayjs | null>(null);
    const [rangeE, setRangeE] = useState<Dayjs | null>(null);

    let pickerWarning = "" ;
    if (!rangeE || !rangeS) {
        pickerWarning = "Please choose a range !";
    } else if (rangeE < rangeS) {
        pickerWarning = "From time must be before To !";
    }

    const afterFiltered = useMemo(() => {

        console.log(`main'useMemo rerun `)

        if ( !rangeS || !rangeE  ) return { array: data };

        const output  = {
            array : [] as Product[] ,
            order : {
                success: {
                    qtn : 0 ,
                    amount :0
                }
            }
        }
        if (rangeE < rangeS )  return output ;

        for ( const item of data ) {
            if ( item.timeStamp >= rangeS.valueOf() &&  item.timeStamp <= rangeE.valueOf() ) {
                output.array.push( item );
                if ( item.status === `success` ) {
                    output.order.success.amount += item.price;
                    output.order.success.qtn ++
                }
            }
        }
        return output;
    }, [rangeS, rangeE]);


  return (
      <>
          <button onClick={() => setNumber(number + 1)}>for test useMemo : {number} </button>
          <hr/>

          <div style={styles.container}>
              <div style={styles.box}>
                  <p style={styles.tag}> Succeed Order : </p>
                  <p style={styles.content}>
                      {"order" in afterFiltered
                          ? afterFiltered.order.success.qtn.toLocaleString()
                          : 0}
                  </p>
              </div>
              <div style={styles.box}>
                  <p style={styles.tag}> Succeed Amount : </p>
                  <p style={styles.content}>
                      {"order" in afterFiltered
                          ? afterFiltered.order.success.amount.toLocaleString()
                          : 0}
                  </p>
              </div>
          </div>

          <div style={styles.pickerWarning}>{pickerWarning}</div>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                  sx={{marginRight: "10px"}}
                  label="From"
                  value={rangeS}
                  onChange={(newValue) => setRangeS(newValue)}
              />
              <DatePicker
                  label="To"
                  value={rangeE}
                  onChange={(newValue) => setRangeE(newValue)}
              />
          </LocalizationProvider>

          <MyTable data={afterFiltered.array}></MyTable>
      </>
  );
}

export default App

// ======================= CSS =======================

const styles = {
    container: {display: "flex", gap: "20px", margin: "10px 0"},
    box: {
        flexGrow: "1",
        padding: "15px 10px",
        borderRadius: "10px", boxShadow: "-1px 1px 3px 0px DarkGrey"
    },
    tag: {
        fontWeight: "bold",
        margin: "0 5px" ,
        opacity : ".7"
    },
    content: {
        fontSize: "40px",
        margin: "10px 5px 0" ,
        fontWeight: "700" ,
        color : "rgb(52 168 83 / 0.9)"
    },

    pickerWarning : {
        paddingBottom: "5px",
        marginBottom: "10px",
        borderBottom: "1px solid gray",
        width: "fit-content",
        color: "tomato",
        fontWeight: "600"
    }
}