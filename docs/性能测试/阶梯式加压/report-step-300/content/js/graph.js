/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 18.0, "minX": 0.0, "maxY": 2025.0, "series": [{"data": [[0.0, 18.0], [0.1, 24.0], [0.2, 25.0], [0.3, 25.0], [0.4, 26.0], [0.5, 26.0], [0.6, 26.0], [0.7, 27.0], [0.8, 27.0], [0.9, 27.0], [1.0, 27.0], [1.1, 28.0], [1.2, 28.0], [1.3, 28.0], [1.4, 28.0], [1.5, 28.0], [1.6, 28.0], [1.7, 29.0], [1.8, 29.0], [1.9, 29.0], [2.0, 29.0], [2.1, 29.0], [2.2, 30.0], [2.3, 30.0], [2.4, 30.0], [2.5, 30.0], [2.6, 31.0], [2.7, 31.0], [2.8, 31.0], [2.9, 31.0], [3.0, 32.0], [3.1, 32.0], [3.2, 32.0], [3.3, 32.0], [3.4, 33.0], [3.5, 33.0], [3.6, 33.0], [3.7, 34.0], [3.8, 35.0], [3.9, 35.0], [4.0, 36.0], [4.1, 38.0], [4.2, 44.0], [4.3, 52.0], [4.4, 54.0], [4.5, 54.0], [4.6, 55.0], [4.7, 55.0], [4.8, 56.0], [4.9, 56.0], [5.0, 56.0], [5.1, 56.0], [5.2, 56.0], [5.3, 57.0], [5.4, 57.0], [5.5, 57.0], [5.6, 57.0], [5.7, 57.0], [5.8, 57.0], [5.9, 58.0], [6.0, 58.0], [6.1, 58.0], [6.2, 58.0], [6.3, 58.0], [6.4, 58.0], [6.5, 58.0], [6.6, 58.0], [6.7, 59.0], [6.8, 59.0], [6.9, 59.0], [7.0, 59.0], [7.1, 59.0], [7.2, 59.0], [7.3, 59.0], [7.4, 59.0], [7.5, 59.0], [7.6, 60.0], [7.7, 60.0], [7.8, 60.0], [7.9, 60.0], [8.0, 60.0], [8.1, 60.0], [8.2, 60.0], [8.3, 60.0], [8.4, 61.0], [8.5, 61.0], [8.6, 61.0], [8.7, 61.0], [8.8, 61.0], [8.9, 61.0], [9.0, 61.0], [9.1, 61.0], [9.2, 61.0], [9.3, 62.0], [9.4, 62.0], [9.5, 62.0], [9.6, 62.0], [9.7, 62.0], [9.8, 62.0], [9.9, 62.0], [10.0, 62.0], [10.1, 63.0], [10.2, 63.0], [10.3, 63.0], [10.4, 63.0], [10.5, 63.0], [10.6, 63.0], [10.7, 63.0], [10.8, 64.0], [10.9, 64.0], [11.0, 64.0], [11.1, 64.0], [11.2, 64.0], [11.3, 64.0], [11.4, 65.0], [11.5, 65.0], [11.6, 65.0], [11.7, 65.0], [11.8, 65.0], [11.9, 66.0], [12.0, 66.0], [12.1, 66.0], [12.2, 66.0], [12.3, 67.0], [12.4, 67.0], [12.5, 67.0], [12.6, 67.0], [12.7, 67.0], [12.8, 68.0], [12.9, 68.0], [13.0, 68.0], [13.1, 69.0], [13.2, 69.0], [13.3, 70.0], [13.4, 70.0], [13.5, 71.0], [13.6, 71.0], [13.7, 72.0], [13.8, 72.0], [13.9, 73.0], [14.0, 74.0], [14.1, 75.0], [14.2, 76.0], [14.3, 77.0], [14.4, 79.0], [14.5, 82.0], [14.6, 85.0], [14.7, 88.0], [14.8, 91.0], [14.9, 94.0], [15.0, 97.0], [15.1, 102.0], [15.2, 110.0], [15.3, 112.0], [15.4, 113.0], [15.5, 114.0], [15.6, 115.0], [15.7, 115.0], [15.8, 115.0], [15.9, 116.0], [16.0, 116.0], [16.1, 116.0], [16.2, 117.0], [16.3, 117.0], [16.4, 117.0], [16.5, 117.0], [16.6, 118.0], [16.7, 118.0], [16.8, 118.0], [16.9, 118.0], [17.0, 118.0], [17.1, 119.0], [17.2, 119.0], [17.3, 119.0], [17.4, 119.0], [17.5, 119.0], [17.6, 120.0], [17.7, 120.0], [17.8, 120.0], [17.9, 120.0], [18.0, 120.0], [18.1, 121.0], [18.2, 121.0], [18.3, 121.0], [18.4, 121.0], [18.5, 121.0], [18.6, 121.0], [18.7, 122.0], [18.8, 122.0], [18.9, 122.0], [19.0, 122.0], [19.1, 122.0], [19.2, 122.0], [19.3, 123.0], [19.4, 123.0], [19.5, 123.0], [19.6, 123.0], [19.7, 123.0], [19.8, 124.0], [19.9, 124.0], [20.0, 124.0], [20.1, 124.0], [20.2, 124.0], [20.3, 125.0], [20.4, 125.0], [20.5, 125.0], [20.6, 125.0], [20.7, 125.0], [20.8, 126.0], [20.9, 126.0], [21.0, 126.0], [21.1, 126.0], [21.2, 127.0], [21.3, 127.0], [21.4, 127.0], [21.5, 127.0], [21.6, 127.0], [21.7, 128.0], [21.8, 128.0], [21.9, 128.0], [22.0, 128.0], [22.1, 129.0], [22.2, 129.0], [22.3, 129.0], [22.4, 129.0], [22.5, 130.0], [22.6, 130.0], [22.7, 130.0], [22.8, 131.0], [22.9, 131.0], [23.0, 131.0], [23.1, 132.0], [23.2, 132.0], [23.3, 132.0], [23.4, 133.0], [23.5, 133.0], [23.6, 133.0], [23.7, 134.0], [23.8, 134.0], [23.9, 135.0], [24.0, 135.0], [24.1, 136.0], [24.2, 136.0], [24.3, 137.0], [24.4, 138.0], [24.5, 138.0], [24.6, 139.0], [24.7, 140.0], [24.8, 141.0], [24.9, 143.0], [25.0, 144.0], [25.1, 146.0], [25.2, 149.0], [25.3, 152.0], [25.4, 156.0], [25.5, 159.0], [25.6, 164.0], [25.7, 171.0], [25.8, 172.0], [25.9, 173.0], [26.0, 174.0], [26.1, 175.0], [26.2, 175.0], [26.3, 176.0], [26.4, 176.0], [26.5, 176.0], [26.6, 177.0], [26.7, 177.0], [26.8, 177.0], [26.9, 177.0], [27.0, 177.0], [27.1, 178.0], [27.2, 178.0], [27.3, 178.0], [27.4, 178.0], [27.5, 178.0], [27.6, 178.0], [27.7, 179.0], [27.8, 179.0], [27.9, 179.0], [28.0, 179.0], [28.1, 179.0], [28.2, 179.0], [28.3, 180.0], [28.4, 180.0], [28.5, 180.0], [28.6, 180.0], [28.7, 180.0], [28.8, 180.0], [28.9, 180.0], [29.0, 181.0], [29.1, 181.0], [29.2, 181.0], [29.3, 181.0], [29.4, 181.0], [29.5, 181.0], [29.6, 181.0], [29.7, 182.0], [29.8, 182.0], [29.9, 182.0], [30.0, 182.0], [30.1, 182.0], [30.2, 182.0], [30.3, 182.0], [30.4, 183.0], [30.5, 183.0], [30.6, 183.0], [30.7, 183.0], [30.8, 183.0], [30.9, 183.0], [31.0, 183.0], [31.1, 184.0], [31.2, 184.0], [31.3, 184.0], [31.4, 184.0], [31.5, 184.0], [31.6, 184.0], [31.7, 185.0], [31.8, 185.0], [31.9, 185.0], [32.0, 185.0], [32.1, 185.0], [32.2, 185.0], [32.3, 185.0], [32.4, 186.0], [32.5, 186.0], [32.6, 186.0], [32.7, 186.0], [32.8, 186.0], [32.9, 187.0], [33.0, 187.0], [33.1, 187.0], [33.2, 187.0], [33.3, 187.0], [33.4, 188.0], [33.5, 188.0], [33.6, 188.0], [33.7, 188.0], [33.8, 189.0], [33.9, 189.0], [34.0, 189.0], [34.1, 189.0], [34.2, 190.0], [34.3, 190.0], [34.4, 190.0], [34.5, 191.0], [34.6, 191.0], [34.7, 191.0], [34.8, 192.0], [34.9, 192.0], [35.0, 193.0], [35.1, 193.0], [35.2, 194.0], [35.3, 194.0], [35.4, 195.0], [35.5, 196.0], [35.6, 196.0], [35.7, 197.0], [35.8, 197.0], [35.9, 198.0], [36.0, 199.0], [36.1, 200.0], [36.2, 201.0], [36.3, 202.0], [36.4, 203.0], [36.5, 204.0], [36.6, 206.0], [36.7, 208.0], [36.8, 211.0], [36.9, 215.0], [37.0, 221.0], [37.1, 229.0], [37.2, 233.0], [37.3, 235.0], [37.4, 236.0], [37.5, 236.0], [37.6, 237.0], [37.7, 238.0], [37.8, 238.0], [37.9, 238.0], [38.0, 239.0], [38.1, 239.0], [38.2, 239.0], [38.3, 240.0], [38.4, 240.0], [38.5, 240.0], [38.6, 240.0], [38.7, 241.0], [38.8, 241.0], [38.9, 241.0], [39.0, 241.0], [39.1, 241.0], [39.2, 242.0], [39.3, 242.0], [39.4, 242.0], [39.5, 242.0], [39.6, 242.0], [39.7, 243.0], [39.8, 243.0], [39.9, 243.0], [40.0, 243.0], [40.1, 243.0], [40.2, 243.0], [40.3, 244.0], [40.4, 244.0], [40.5, 244.0], [40.6, 244.0], [40.7, 244.0], [40.8, 244.0], [40.9, 245.0], [41.0, 245.0], [41.1, 245.0], [41.2, 245.0], [41.3, 245.0], [41.4, 245.0], [41.5, 246.0], [41.6, 246.0], [41.7, 246.0], [41.8, 246.0], [41.9, 246.0], [42.0, 246.0], [42.1, 247.0], [42.2, 247.0], [42.3, 247.0], [42.4, 247.0], [42.5, 247.0], [42.6, 247.0], [42.7, 248.0], [42.8, 248.0], [42.9, 248.0], [43.0, 248.0], [43.1, 248.0], [43.2, 248.0], [43.3, 249.0], [43.4, 249.0], [43.5, 249.0], [43.6, 249.0], [43.7, 249.0], [43.8, 250.0], [43.9, 250.0], [44.0, 250.0], [44.1, 250.0], [44.2, 250.0], [44.3, 251.0], [44.4, 251.0], [44.5, 251.0], [44.6, 251.0], [44.7, 252.0], [44.8, 252.0], [44.9, 252.0], [45.0, 252.0], [45.1, 253.0], [45.2, 253.0], [45.3, 253.0], [45.4, 254.0], [45.5, 254.0], [45.6, 254.0], [45.7, 254.0], [45.8, 255.0], [45.9, 255.0], [46.0, 256.0], [46.1, 256.0], [46.2, 257.0], [46.3, 257.0], [46.4, 258.0], [46.5, 258.0], [46.6, 259.0], [46.7, 260.0], [46.8, 261.0], [46.9, 261.0], [47.0, 262.0], [47.1, 263.0], [47.2, 265.0], [47.3, 266.0], [47.4, 268.0], [47.5, 270.0], [47.6, 274.0], [47.7, 280.0], [47.8, 288.0], [47.9, 293.0], [48.0, 295.0], [48.1, 296.0], [48.2, 297.0], [48.3, 298.0], [48.4, 299.0], [48.5, 300.0], [48.6, 300.0], [48.7, 301.0], [48.8, 301.0], [48.9, 301.0], [49.0, 302.0], [49.1, 302.0], [49.2, 302.0], [49.3, 303.0], [49.4, 303.0], [49.5, 304.0], [49.6, 304.0], [49.7, 304.0], [49.8, 305.0], [49.9, 305.0], [50.0, 306.0], [50.1, 306.0], [50.2, 306.0], [50.3, 307.0], [50.4, 307.0], [50.5, 308.0], [50.6, 308.0], [50.7, 308.0], [50.8, 309.0], [50.9, 309.0], [51.0, 310.0], [51.1, 310.0], [51.2, 311.0], [51.3, 311.0], [51.4, 311.0], [51.5, 312.0], [51.6, 312.0], [51.7, 313.0], [51.8, 313.0], [51.9, 314.0], [52.0, 314.0], [52.1, 315.0], [52.2, 315.0], [52.3, 316.0], [52.4, 316.0], [52.5, 317.0], [52.6, 317.0], [52.7, 318.0], [52.8, 318.0], [52.9, 319.0], [53.0, 319.0], [53.1, 320.0], [53.2, 320.0], [53.3, 321.0], [53.4, 321.0], [53.5, 322.0], [53.6, 322.0], [53.7, 322.0], [53.8, 323.0], [53.9, 323.0], [54.0, 324.0], [54.1, 324.0], [54.2, 325.0], [54.3, 325.0], [54.4, 326.0], [54.5, 326.0], [54.6, 326.0], [54.7, 327.0], [54.8, 327.0], [54.9, 327.0], [55.0, 327.0], [55.1, 328.0], [55.2, 328.0], [55.3, 328.0], [55.4, 328.0], [55.5, 328.0], [55.6, 329.0], [55.7, 329.0], [55.8, 329.0], [55.9, 329.0], [56.0, 329.0], [56.1, 329.0], [56.2, 330.0], [56.3, 330.0], [56.4, 330.0], [56.5, 330.0], [56.6, 330.0], [56.7, 330.0], [56.8, 330.0], [56.9, 330.0], [57.0, 331.0], [57.1, 331.0], [57.2, 331.0], [57.3, 331.0], [57.4, 331.0], [57.5, 331.0], [57.6, 331.0], [57.7, 331.0], [57.8, 331.0], [57.9, 331.0], [58.0, 332.0], [58.1, 332.0], [58.2, 332.0], [58.3, 332.0], [58.4, 332.0], [58.5, 332.0], [58.6, 332.0], [58.7, 332.0], [58.8, 332.0], [58.9, 332.0], [59.0, 332.0], [59.1, 333.0], [59.2, 333.0], [59.3, 333.0], [59.4, 333.0], [59.5, 333.0], [59.6, 333.0], [59.7, 333.0], [59.8, 333.0], [59.9, 333.0], [60.0, 333.0], [60.1, 333.0], [60.2, 333.0], [60.3, 334.0], [60.4, 334.0], [60.5, 334.0], [60.6, 334.0], [60.7, 334.0], [60.8, 334.0], [60.9, 334.0], [61.0, 334.0], [61.1, 334.0], [61.2, 334.0], [61.3, 334.0], [61.4, 334.0], [61.5, 334.0], [61.6, 334.0], [61.7, 335.0], [61.8, 335.0], [61.9, 335.0], [62.0, 335.0], [62.1, 335.0], [62.2, 335.0], [62.3, 335.0], [62.4, 335.0], [62.5, 335.0], [62.6, 335.0], [62.7, 335.0], [62.8, 335.0], [62.9, 335.0], [63.0, 335.0], [63.1, 335.0], [63.2, 336.0], [63.3, 336.0], [63.4, 336.0], [63.5, 336.0], [63.6, 336.0], [63.7, 336.0], [63.8, 336.0], [63.9, 336.0], [64.0, 336.0], [64.1, 336.0], [64.2, 336.0], [64.3, 336.0], [64.4, 336.0], [64.5, 336.0], [64.6, 336.0], [64.7, 337.0], [64.8, 337.0], [64.9, 337.0], [65.0, 337.0], [65.1, 337.0], [65.2, 337.0], [65.3, 337.0], [65.4, 337.0], [65.5, 337.0], [65.6, 337.0], [65.7, 337.0], [65.8, 337.0], [65.9, 337.0], [66.0, 337.0], [66.1, 337.0], [66.2, 337.0], [66.3, 338.0], [66.4, 338.0], [66.5, 338.0], [66.6, 338.0], [66.7, 338.0], [66.8, 338.0], [66.9, 338.0], [67.0, 338.0], [67.1, 338.0], [67.2, 338.0], [67.3, 338.0], [67.4, 338.0], [67.5, 338.0], [67.6, 338.0], [67.7, 338.0], [67.8, 339.0], [67.9, 339.0], [68.0, 339.0], [68.1, 339.0], [68.2, 339.0], [68.3, 339.0], [68.4, 339.0], [68.5, 339.0], [68.6, 339.0], [68.7, 339.0], [68.8, 339.0], [68.9, 339.0], [69.0, 339.0], [69.1, 339.0], [69.2, 339.0], [69.3, 340.0], [69.4, 340.0], [69.5, 340.0], [69.6, 340.0], [69.7, 340.0], [69.8, 340.0], [69.9, 340.0], [70.0, 340.0], [70.1, 340.0], [70.2, 340.0], [70.3, 340.0], [70.4, 340.0], [70.5, 340.0], [70.6, 340.0], [70.7, 341.0], [70.8, 341.0], [70.9, 341.0], [71.0, 341.0], [71.1, 341.0], [71.2, 341.0], [71.3, 341.0], [71.4, 341.0], [71.5, 341.0], [71.6, 341.0], [71.7, 341.0], [71.8, 341.0], [71.9, 341.0], [72.0, 341.0], [72.1, 342.0], [72.2, 342.0], [72.3, 342.0], [72.4, 342.0], [72.5, 342.0], [72.6, 342.0], [72.7, 342.0], [72.8, 342.0], [72.9, 342.0], [73.0, 342.0], [73.1, 342.0], [73.2, 342.0], [73.3, 342.0], [73.4, 343.0], [73.5, 343.0], [73.6, 343.0], [73.7, 343.0], [73.8, 343.0], [73.9, 343.0], [74.0, 343.0], [74.1, 343.0], [74.2, 343.0], [74.3, 343.0], [74.4, 343.0], [74.5, 343.0], [74.6, 344.0], [74.7, 344.0], [74.8, 344.0], [74.9, 344.0], [75.0, 344.0], [75.1, 344.0], [75.2, 344.0], [75.3, 344.0], [75.4, 344.0], [75.5, 344.0], [75.6, 344.0], [75.7, 345.0], [75.8, 345.0], [75.9, 345.0], [76.0, 345.0], [76.1, 345.0], [76.2, 345.0], [76.3, 345.0], [76.4, 345.0], [76.5, 345.0], [76.6, 345.0], [76.7, 345.0], [76.8, 346.0], [76.9, 346.0], [77.0, 346.0], [77.1, 346.0], [77.2, 346.0], [77.3, 346.0], [77.4, 346.0], [77.5, 346.0], [77.6, 346.0], [77.7, 347.0], [77.8, 347.0], [77.9, 347.0], [78.0, 347.0], [78.1, 347.0], [78.2, 347.0], [78.3, 347.0], [78.4, 347.0], [78.5, 348.0], [78.6, 348.0], [78.7, 348.0], [78.8, 348.0], [78.9, 348.0], [79.0, 348.0], [79.1, 348.0], [79.2, 348.0], [79.3, 349.0], [79.4, 349.0], [79.5, 349.0], [79.6, 349.0], [79.7, 349.0], [79.8, 349.0], [79.9, 349.0], [80.0, 350.0], [80.1, 350.0], [80.2, 350.0], [80.3, 350.0], [80.4, 350.0], [80.5, 350.0], [80.6, 350.0], [80.7, 351.0], [80.8, 351.0], [80.9, 351.0], [81.0, 351.0], [81.1, 351.0], [81.2, 351.0], [81.3, 352.0], [81.4, 352.0], [81.5, 352.0], [81.6, 352.0], [81.7, 352.0], [81.8, 353.0], [81.9, 353.0], [82.0, 353.0], [82.1, 353.0], [82.2, 353.0], [82.3, 354.0], [82.4, 354.0], [82.5, 354.0], [82.6, 354.0], [82.7, 354.0], [82.8, 355.0], [82.9, 355.0], [83.0, 355.0], [83.1, 355.0], [83.2, 355.0], [83.3, 356.0], [83.4, 356.0], [83.5, 356.0], [83.6, 356.0], [83.7, 356.0], [83.8, 357.0], [83.9, 357.0], [84.0, 357.0], [84.1, 357.0], [84.2, 358.0], [84.3, 358.0], [84.4, 358.0], [84.5, 358.0], [84.6, 358.0], [84.7, 359.0], [84.8, 359.0], [84.9, 359.0], [85.0, 359.0], [85.1, 359.0], [85.2, 360.0], [85.3, 360.0], [85.4, 360.0], [85.5, 360.0], [85.6, 360.0], [85.7, 360.0], [85.8, 361.0], [85.9, 361.0], [86.0, 361.0], [86.1, 361.0], [86.2, 361.0], [86.3, 362.0], [86.4, 362.0], [86.5, 362.0], [86.6, 362.0], [86.7, 362.0], [86.8, 362.0], [86.9, 363.0], [87.0, 363.0], [87.1, 363.0], [87.2, 363.0], [87.3, 363.0], [87.4, 363.0], [87.5, 364.0], [87.6, 364.0], [87.7, 364.0], [87.8, 364.0], [87.9, 364.0], [88.0, 365.0], [88.1, 365.0], [88.2, 365.0], [88.3, 365.0], [88.4, 365.0], [88.5, 366.0], [88.6, 366.0], [88.7, 366.0], [88.8, 366.0], [88.9, 366.0], [89.0, 366.0], [89.1, 367.0], [89.2, 367.0], [89.3, 367.0], [89.4, 367.0], [89.5, 367.0], [89.6, 368.0], [89.7, 368.0], [89.8, 368.0], [89.9, 368.0], [90.0, 368.0], [90.1, 369.0], [90.2, 369.0], [90.3, 369.0], [90.4, 369.0], [90.5, 369.0], [90.6, 370.0], [90.7, 370.0], [90.8, 370.0], [90.9, 370.0], [91.0, 371.0], [91.1, 371.0], [91.2, 371.0], [91.3, 371.0], [91.4, 372.0], [91.5, 372.0], [91.6, 372.0], [91.7, 372.0], [91.8, 373.0], [91.9, 373.0], [92.0, 373.0], [92.1, 373.0], [92.2, 374.0], [92.3, 374.0], [92.4, 374.0], [92.5, 375.0], [92.6, 375.0], [92.7, 375.0], [92.8, 376.0], [92.9, 376.0], [93.0, 377.0], [93.1, 377.0], [93.2, 378.0], [93.3, 378.0], [93.4, 379.0], [93.5, 379.0], [93.6, 380.0], [93.7, 381.0], [93.8, 381.0], [93.9, 382.0], [94.0, 383.0], [94.1, 384.0], [94.2, 384.0], [94.3, 385.0], [94.4, 386.0], [94.5, 388.0], [94.6, 389.0], [94.7, 390.0], [94.8, 391.0], [94.9, 393.0], [95.0, 395.0], [95.1, 398.0], [95.2, 401.0], [95.3, 405.0], [95.4, 409.0], [95.5, 414.0], [95.6, 417.0], [95.7, 421.0], [95.8, 424.0], [95.9, 427.0], [96.0, 431.0], [96.1, 434.0], [96.2, 437.0], [96.3, 440.0], [96.4, 442.0], [96.5, 445.0], [96.6, 449.0], [96.7, 452.0], [96.8, 454.0], [96.9, 457.0], [97.0, 460.0], [97.1, 462.0], [97.2, 466.0], [97.3, 471.0], [97.4, 485.0], [97.5, 500.0], [97.6, 533.0], [97.7, 580.0], [97.8, 593.0], [97.9, 606.0], [98.0, 622.0], [98.1, 635.0], [98.2, 640.0], [98.3, 643.0], [98.4, 646.0], [98.5, 649.0], [98.6, 651.0], [98.7, 654.0], [98.8, 657.0], [98.9, 660.0], [99.0, 664.0], [99.1, 669.0], [99.2, 675.0], [99.3, 684.0], [99.4, 694.0], [99.5, 703.0], [99.6, 711.0], [99.7, 726.0], [99.8, 823.0], [99.9, 943.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 79831.0, "series": [{"data": [[0.0, 25747.0], [600.0, 2754.0], [700.0, 538.0], [200.0, 21227.0], [800.0, 182.0], [900.0, 139.0], [1000.0, 42.0], [1100.0, 4.0], [300.0, 79831.0], [1200.0, 16.0], [1500.0, 1.0], [100.0, 35980.0], [400.0, 3991.0], [1600.0, 1.0], [500.0, 599.0], [2000.0, 1.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2000.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 3.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 166787.0, "series": [{"data": [[0.0, 166787.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 4263.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 3.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 1.0, "minX": 1.7974062E12, "maxY": 298.9098202274675, "series": [{"data": [[1.79740626E12, 170.46241429200595], [1.79740638E12, 298.9098202274675], [1.7974062E12, 71.29254558716279], [1.79740632E12, 283.0586294890179]], "isOverall": false, "label": "阶梯式加压-用户列表-300-ThreadStarter", "isController": false}, {"data": [[1.7974062E12, 1.0]], "isOverall": false, "label": "登录获取token", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740638E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 63.789155094358954, "minX": 1.0, "maxY": 967.0, "series": [{"data": [[3.0, 314.5], [5.0, 311.5], [6.0, 313.0], [11.0, 315.2], [14.0, 317.0], [16.0, 258.4], [17.0, 155.28571428571428], [18.0, 317.0], [19.0, 324.0], [21.0, 171.75], [22.0, 319.0], [24.0, 220.0], [25.0, 321.0], [26.0, 319.0], [28.0, 322.0], [30.0, 485.0], [33.0, 321.3333333333333], [35.0, 323.5], [37.0, 651.0], [36.0, 322.0], [38.0, 318.0], [41.0, 319.0], [40.0, 326.0], [43.0, 322.0], [45.0, 966.0], [44.0, 662.0], [46.0, 322.0], [49.0, 323.0], [48.0, 321.0], [50.0, 63.789155094358954], [51.0, 188.0], [54.0, 165.625], [57.0, 320.0], [56.0, 319.5], [59.0, 317.0], [58.0, 322.0], [61.0, 324.5], [63.0, 324.0], [62.0, 321.0], [67.0, 322.6666666666667], [64.0, 323.0], [71.0, 322.5], [70.0, 325.0], [68.0, 324.0], [74.0, 323.0], [72.0, 321.0], [79.0, 326.0], [78.0, 320.5], [76.0, 488.0], [83.0, 328.0], [82.0, 327.0], [81.0, 325.0], [80.0, 323.0], [87.0, 326.0], [84.0, 325.0], [91.0, 324.6666666666667], [89.0, 326.0], [94.0, 967.0], [93.0, 321.0], [92.0, 657.0], [96.0, 256.3333333333333], [99.0, 134.0], [98.0, 318.0], [97.0, 317.0], [100.0, 128.08819178781036], [102.0, 325.0], [105.0, 90.0], [107.0, 324.0], [104.0, 325.5], [111.0, 327.0], [110.0, 323.0], [114.0, 323.5], [112.0, 325.0], [116.0, 212.8], [118.0, 319.0], [117.0, 322.0], [121.0, 205.66666666666666], [122.0, 328.5], [127.0, 327.6666666666667], [124.0, 329.0], [134.0, 328.0], [131.0, 332.0], [130.0, 327.0], [142.0, 270.3333333333333], [143.0, 333.0], [138.0, 334.0], [137.0, 325.0], [136.0, 328.5], [149.0, 148.66666666666666], [150.0, 185.02589171661631], [151.0, 334.0], [147.0, 332.0], [145.0, 336.5], [152.0, 228.33333333333334], [154.0, 181.0], [155.0, 267.6], [156.0, 252.5], [159.0, 327.0], [160.0, 254.0], [165.0, 333.0], [163.0, 336.0], [162.0, 338.5], [161.0, 338.5], [174.0, 289.0], [173.0, 344.0], [170.0, 338.2], [183.0, 343.0], [182.0, 345.0], [181.0, 340.6666666666667], [180.0, 340.0], [177.0, 341.6666666666667], [190.0, 347.0], [189.0, 351.0], [188.0, 342.75], [184.0, 341.0], [192.0, 197.0], [194.0, 270.5], [196.0, 201.0], [197.0, 193.0], [198.0, 203.0], [195.0, 342.0], [200.0, 249.9227478485777], [201.0, 298.5], [202.0, 298.0], [206.0, 244.0], [204.0, 343.0], [203.0, 344.0], [209.0, 246.0], [214.0, 343.6666666666667], [211.0, 346.0], [210.0, 351.0], [208.0, 343.25], [223.0, 270.0], [222.0, 346.0], [221.0, 347.0], [220.0, 349.0], [219.0, 350.0], [217.0, 343.3333333333333], [224.0, 268.0], [227.0, 267.3333333333333], [231.0, 294.6666666666667], [230.0, 350.0], [228.0, 348.3333333333333], [225.0, 346.3333333333333], [236.0, 270.0], [238.0, 457.3333333333333], [235.0, 346.5], [234.0, 346.0], [232.0, 346.0], [241.0, 270.0], [243.0, 310.0], [244.0, 311.0], [246.0, 354.0], [242.0, 350.5], [240.0, 353.0], [250.0, 325.4121267750122], [252.0, 300.0], [255.0, 347.0], [254.0, 512.0], [253.0, 351.0], [251.0, 351.0], [249.0, 351.0], [248.0, 355.3333333333333], [256.0, 320.6666666666667], [261.0, 313.0], [264.0, 331.6], [266.0, 312.6666666666667], [268.0, 356.75], [262.0, 349.75], [258.0, 352.0], [273.0, 314.0], [276.0, 318.0], [287.0, 440.25], [283.0, 354.75], [280.0, 356.0], [279.0, 441.75], [277.0, 365.6666666666667], [275.0, 371.0], [274.0, 376.0], [289.0, 331.0], [294.0, 238.66666666666669], [300.0, 353.7539064656813], [299.0, 363.5], [297.0, 362.0], [296.0, 359.3333333333333], [295.0, 354.0], [293.0, 358.0], [291.0, 359.0], [1.0, 249.0]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[213.01432304607394, 259.13412217266136]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 300.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 219363.65, "minX": 1.7974062E12, "maxY": 5901195.95, "series": [{"data": [[1.79740626E12, 5838750.6], [1.79740638E12, 5005489.633333334], [1.7974062E12, 4196267.6], [1.79740632E12, 5901195.95]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79740626E12, 305222.4], [1.79740638E12, 261664.0], [1.7974062E12, 219363.65], [1.79740632E12, 308486.4]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740638E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 91.70197806045087, "minX": 1.7974062E12, "maxY": 351.28989025124037, "series": [{"data": [[1.79740626E12, 214.4856052504676], [1.79740638E12, 342.9359178182696], [1.7974062E12, 91.70197806045087], [1.79740632E12, 351.28989025124037]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740638E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 91.62901155327376, "minX": 1.7974062E12, "maxY": 351.21507852534296, "series": [{"data": [[1.79740626E12, 214.41204839487597], [1.79740638E12, 342.86755533814227], [1.7974062E12, 91.62901155327376], [1.79740632E12, 351.21507852534296]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740638E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.007288736700501403, "minX": 1.7974062E12, "maxY": 0.011524098494573465, "series": [{"data": [[1.79740626E12, 0.009666394078547288], [1.79740638E12, 0.007288736700501403], [1.7974062E12, 0.011524098494573465], [1.79740632E12, 0.00809111844152612]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740638E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 18.0, "minX": 1.7974062E12, "maxY": 2025.0, "series": [{"data": [[1.79740626E12, 1227.0], [1.79740638E12, 1591.0], [1.7974062E12, 422.0], [1.79740632E12, 2025.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79740626E12, 339.0], [1.79740638E12, 362.0], [1.7974062E12, 142.0], [1.79740632E12, 380.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79740626E12, 606.9900000000016], [1.79740638E12, 670.9900000000016], [1.7974062E12, 232.0], [1.79740632E12, 711.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79740626E12, 423.90000000000146], [1.79740638E12, 374.0], [1.7974062E12, 168.0], [1.79740632E12, 401.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79740626E12, 20.0], [1.79740638E12, 19.0], [1.7974062E12, 18.0], [1.79740632E12, 21.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79740626E12, 249.0], [1.79740638E12, 341.0], [1.7974062E12, 122.0], [1.79740632E12, 358.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740638E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 59.0, "minX": 125.0, "maxY": 456.0, "series": [{"data": [[125.0, 70.0], [545.0, 88.0], [554.0, 169.0], [576.0, 373.0], [614.0, 350.0], [668.0, 70.0], [641.0, 456.0], [694.0, 146.0], [676.0, 347.0], [684.0, 444.0], [711.0, 87.0], [731.0, 67.0], [715.0, 134.0], [721.0, 134.0], [734.0, 268.0], [720.0, 343.0], [713.0, 395.0], [714.0, 420.0], [716.0, 376.0], [762.0, 126.0], [756.0, 132.0], [750.0, 67.0], [758.0, 246.0], [759.0, 322.0], [754.0, 132.0], [757.0, 132.0], [753.0, 342.0], [751.0, 336.0], [742.0, 338.0], [741.0, 342.0], [764.0, 325.0], [766.0, 336.0], [772.0, 63.5], [789.0, 266.0], [799.0, 186.0], [785.0, 246.0], [787.0, 316.0], [786.0, 311.0], [794.0, 187.0], [793.0, 385.0], [796.0, 188.0], [795.0, 374.0], [798.0, 186.0], [790.0, 243.0], [791.0, 252.0], [792.0, 61.0], [778.0, 80.0], [776.0, 380.0], [775.0, 62.0], [773.0, 125.0], [768.0, 318.0], [782.0, 128.0], [779.0, 129.0], [824.0, 64.0], [825.0, 64.0], [801.0, 62.0], [802.0, 247.0], [826.0, 71.0], [800.0, 246.0], [815.0, 182.0], [829.0, 59.0], [816.0, 122.0], [818.0, 244.0], [817.0, 244.0], [830.0, 169.0], [821.0, 254.0], [820.0, 208.5], [822.0, 121.0], [823.0, 365.0], [819.0, 192.0], [803.0, 190.0], [804.0, 245.0], [805.0, 179.0], [807.0, 202.5], [806.0, 238.0], [814.0, 366.0], [811.0, 247.0], [813.0, 249.0], [812.0, 247.0], [809.0, 121.0], [810.0, 308.0], [828.0, 60.0], [827.0, 130.0], [837.0, 120.0], [846.0, 370.0], [859.0, 348.0], [836.0, 360.0], [835.0, 363.0], [863.0, 348.0], [852.0, 352.5], [861.0, 345.0], [844.0, 340.0], [840.0, 359.0], [857.0, 340.0], [880.0, 341.0], [871.0, 344.0], [893.0, 335.0], [895.0, 334.0], [879.0, 336.0], [878.0, 340.0], [877.0, 339.0], [876.0, 343.0], [875.0, 341.0], [874.0, 343.0], [872.0, 346.0], [873.0, 344.0], [887.0, 339.0], [886.0, 339.0], [885.0, 337.0], [883.0, 338.0], [869.0, 343.0], [870.0, 346.0], [867.0, 341.0], [866.0, 341.0], [892.0, 339.0], [889.0, 338.0], [890.0, 334.0], [891.0, 338.0], [881.0, 338.0], [882.0, 340.0], [899.0, 335.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 899.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 59.0, "minX": 125.0, "maxY": 456.0, "series": [{"data": [[125.0, 70.0], [545.0, 88.0], [554.0, 168.5], [576.0, 373.0], [614.0, 350.0], [668.0, 70.0], [641.0, 456.0], [694.0, 146.0], [676.0, 347.0], [684.0, 443.5], [711.0, 87.0], [731.0, 67.0], [715.0, 134.0], [721.0, 134.0], [734.0, 268.0], [720.0, 343.0], [713.0, 395.0], [714.0, 420.0], [716.0, 376.0], [762.0, 125.5], [756.0, 132.0], [750.0, 66.0], [758.0, 246.0], [759.0, 322.0], [754.0, 132.0], [757.0, 132.0], [753.0, 342.0], [751.0, 336.0], [742.0, 338.0], [741.0, 342.0], [764.0, 325.0], [766.0, 335.5], [772.0, 63.0], [789.0, 266.0], [799.0, 186.0], [785.0, 246.0], [787.0, 315.0], [786.0, 311.0], [794.0, 187.0], [793.0, 385.0], [796.0, 188.0], [795.0, 374.0], [798.0, 186.0], [790.0, 243.0], [791.0, 252.0], [792.0, 61.0], [778.0, 79.5], [776.0, 380.0], [775.0, 62.0], [773.0, 124.0], [768.0, 317.0], [782.0, 128.0], [779.0, 129.0], [824.0, 64.0], [825.0, 64.0], [801.0, 62.0], [802.0, 247.0], [826.0, 71.0], [800.0, 246.0], [815.0, 182.0], [829.0, 59.0], [816.0, 122.0], [818.0, 244.0], [817.0, 244.0], [830.0, 169.0], [821.0, 254.0], [820.0, 208.0], [822.0, 121.0], [823.0, 365.0], [819.0, 192.0], [803.0, 190.0], [804.0, 245.0], [805.0, 179.0], [807.0, 202.0], [806.0, 238.0], [814.0, 366.0], [811.0, 247.0], [813.0, 249.0], [812.0, 247.0], [809.0, 121.0], [810.0, 308.0], [828.0, 60.0], [827.0, 130.0], [837.0, 120.0], [846.0, 370.0], [859.0, 348.0], [836.0, 360.0], [835.0, 363.0], [863.0, 348.0], [852.0, 352.0], [861.0, 345.0], [844.0, 340.0], [840.0, 359.0], [857.0, 340.0], [880.0, 341.0], [871.0, 344.0], [893.0, 335.0], [895.0, 333.0], [879.0, 336.0], [878.0, 340.0], [877.0, 339.0], [876.0, 343.0], [875.0, 341.0], [874.0, 343.0], [872.0, 345.5], [873.0, 343.0], [887.0, 338.0], [886.0, 339.0], [885.0, 337.0], [883.0, 338.0], [869.0, 343.0], [870.0, 346.0], [867.0, 341.0], [866.0, 341.0], [892.0, 339.0], [889.0, 338.0], [890.0, 334.0], [891.0, 338.0], [881.0, 338.0], [882.0, 340.0], [899.0, 334.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 899.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 572.9333333333333, "minX": 1.7974062E12, "maxY": 804.1833333333333, "series": [{"data": [[1.79740626E12, 797.35], [1.79740638E12, 676.4166666666666], [1.7974062E12, 572.9333333333333], [1.79740632E12, 804.1833333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740638E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 571.2666666666667, "minX": 1.7974062E12, "maxY": 803.35, "series": [{"data": [[1.79740626E12, 794.85], [1.79740638E12, 681.4166666666666], [1.7974062E12, 571.2666666666667], [1.79740632E12, 803.35]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740638E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 571.2666666666667, "minX": 1.7974062E12, "maxY": 803.35, "series": [{"data": [[1.79740626E12, 794.85], [1.79740638E12, 681.4166666666666], [1.7974062E12, 571.2666666666667], [1.79740632E12, 803.35]], "isOverall": false, "label": "HTTP Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740638E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 571.2666666666667, "minX": 1.7974062E12, "maxY": 803.35, "series": [{"data": [[1.79740626E12, 794.85], [1.79740638E12, 681.4166666666666], [1.7974062E12, 571.2666666666667], [1.79740632E12, 803.35]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740638E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

