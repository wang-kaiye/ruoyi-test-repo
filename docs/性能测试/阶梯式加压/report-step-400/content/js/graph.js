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
        data: {"result": {"minY": 17.0, "minX": 0.0, "maxY": 2357.0, "series": [{"data": [[0.0, 17.0], [0.1, 26.0], [0.2, 27.0], [0.3, 28.0], [0.4, 28.0], [0.5, 28.0], [0.6, 28.0], [0.7, 29.0], [0.8, 29.0], [0.9, 29.0], [1.0, 29.0], [1.1, 29.0], [1.2, 30.0], [1.3, 30.0], [1.4, 30.0], [1.5, 30.0], [1.6, 30.0], [1.7, 30.0], [1.8, 31.0], [1.9, 31.0], [2.0, 31.0], [2.1, 31.0], [2.2, 31.0], [2.3, 31.0], [2.4, 32.0], [2.5, 32.0], [2.6, 32.0], [2.7, 32.0], [2.8, 32.0], [2.9, 33.0], [3.0, 33.0], [3.1, 33.0], [3.2, 33.0], [3.3, 34.0], [3.4, 34.0], [3.5, 34.0], [3.6, 34.0], [3.7, 35.0], [3.8, 35.0], [3.9, 36.0], [4.0, 36.0], [4.1, 37.0], [4.2, 38.0], [4.3, 39.0], [4.4, 41.0], [4.5, 44.0], [4.6, 48.0], [4.7, 49.0], [4.8, 50.0], [4.9, 51.0], [5.0, 51.0], [5.1, 52.0], [5.2, 52.0], [5.3, 53.0], [5.4, 53.0], [5.5, 53.0], [5.6, 53.0], [5.7, 54.0], [5.8, 54.0], [5.9, 54.0], [6.0, 55.0], [6.1, 55.0], [6.2, 55.0], [6.3, 55.0], [6.4, 55.0], [6.5, 56.0], [6.6, 56.0], [6.7, 56.0], [6.8, 56.0], [6.9, 57.0], [7.0, 57.0], [7.1, 57.0], [7.2, 57.0], [7.3, 58.0], [7.4, 58.0], [7.5, 58.0], [7.6, 58.0], [7.7, 58.0], [7.8, 59.0], [7.9, 59.0], [8.0, 59.0], [8.1, 59.0], [8.2, 59.0], [8.3, 60.0], [8.4, 60.0], [8.5, 60.0], [8.6, 60.0], [8.7, 61.0], [8.8, 61.0], [8.9, 61.0], [9.0, 61.0], [9.1, 62.0], [9.2, 62.0], [9.3, 62.0], [9.4, 63.0], [9.5, 63.0], [9.6, 63.0], [9.7, 63.0], [9.8, 64.0], [9.9, 64.0], [10.0, 64.0], [10.1, 65.0], [10.2, 65.0], [10.3, 65.0], [10.4, 66.0], [10.5, 66.0], [10.6, 67.0], [10.7, 67.0], [10.8, 67.0], [10.9, 68.0], [11.0, 68.0], [11.1, 69.0], [11.2, 69.0], [11.3, 70.0], [11.4, 70.0], [11.5, 71.0], [11.6, 71.0], [11.7, 72.0], [11.8, 72.0], [11.9, 73.0], [12.0, 73.0], [12.1, 74.0], [12.2, 75.0], [12.3, 76.0], [12.4, 76.0], [12.5, 77.0], [12.6, 78.0], [12.7, 79.0], [12.8, 80.0], [12.9, 81.0], [13.0, 83.0], [13.1, 84.0], [13.2, 86.0], [13.3, 88.0], [13.4, 90.0], [13.5, 94.0], [13.6, 98.0], [13.7, 104.0], [13.8, 111.0], [13.9, 116.0], [14.0, 117.0], [14.1, 118.0], [14.2, 119.0], [14.3, 120.0], [14.4, 120.0], [14.5, 121.0], [14.6, 121.0], [14.7, 122.0], [14.8, 122.0], [14.9, 122.0], [15.0, 123.0], [15.1, 123.0], [15.2, 123.0], [15.3, 124.0], [15.4, 124.0], [15.5, 124.0], [15.6, 125.0], [15.7, 125.0], [15.8, 125.0], [15.9, 125.0], [16.0, 126.0], [16.1, 126.0], [16.2, 126.0], [16.3, 127.0], [16.4, 127.0], [16.5, 127.0], [16.6, 128.0], [16.7, 128.0], [16.8, 128.0], [16.9, 128.0], [17.0, 129.0], [17.1, 129.0], [17.2, 129.0], [17.3, 130.0], [17.4, 130.0], [17.5, 131.0], [17.6, 131.0], [17.7, 131.0], [17.8, 132.0], [17.9, 132.0], [18.0, 132.0], [18.1, 133.0], [18.2, 133.0], [18.3, 134.0], [18.4, 134.0], [18.5, 134.0], [18.6, 135.0], [18.7, 135.0], [18.8, 136.0], [18.9, 136.0], [19.0, 137.0], [19.1, 137.0], [19.2, 138.0], [19.3, 138.0], [19.4, 139.0], [19.5, 139.0], [19.6, 140.0], [19.7, 140.0], [19.8, 141.0], [19.9, 142.0], [20.0, 143.0], [20.1, 143.0], [20.2, 144.0], [20.3, 145.0], [20.4, 145.0], [20.5, 146.0], [20.6, 147.0], [20.7, 148.0], [20.8, 148.0], [20.9, 149.0], [21.0, 150.0], [21.1, 151.0], [21.2, 152.0], [21.3, 154.0], [21.4, 155.0], [21.5, 157.0], [21.6, 160.0], [21.7, 163.0], [21.8, 168.0], [21.9, 174.0], [22.0, 177.0], [22.1, 178.0], [22.2, 179.0], [22.3, 180.0], [22.4, 181.0], [22.5, 181.0], [22.6, 182.0], [22.7, 182.0], [22.8, 183.0], [22.9, 183.0], [23.0, 183.0], [23.1, 184.0], [23.2, 184.0], [23.3, 184.0], [23.4, 185.0], [23.5, 185.0], [23.6, 185.0], [23.7, 186.0], [23.8, 186.0], [23.9, 186.0], [24.0, 186.0], [24.1, 187.0], [24.2, 187.0], [24.3, 187.0], [24.4, 188.0], [24.5, 188.0], [24.6, 188.0], [24.7, 188.0], [24.8, 189.0], [24.9, 189.0], [25.0, 189.0], [25.1, 190.0], [25.2, 190.0], [25.3, 191.0], [25.4, 191.0], [25.5, 191.0], [25.6, 192.0], [25.7, 192.0], [25.8, 193.0], [25.9, 193.0], [26.0, 193.0], [26.1, 194.0], [26.2, 194.0], [26.3, 195.0], [26.4, 195.0], [26.5, 195.0], [26.6, 196.0], [26.7, 196.0], [26.8, 197.0], [26.9, 198.0], [27.0, 198.0], [27.1, 199.0], [27.2, 199.0], [27.3, 200.0], [27.4, 201.0], [27.5, 202.0], [27.6, 203.0], [27.7, 204.0], [27.8, 205.0], [27.9, 206.0], [28.0, 208.0], [28.1, 209.0], [28.2, 211.0], [28.3, 212.0], [28.4, 214.0], [28.5, 216.0], [28.6, 218.0], [28.7, 221.0], [28.8, 224.0], [28.9, 227.0], [29.0, 230.0], [29.1, 234.0], [29.2, 237.0], [29.3, 239.0], [29.4, 240.0], [29.5, 241.0], [29.6, 242.0], [29.7, 242.0], [29.8, 243.0], [29.9, 243.0], [30.0, 244.0], [30.1, 244.0], [30.2, 245.0], [30.3, 245.0], [30.4, 245.0], [30.5, 246.0], [30.6, 246.0], [30.7, 246.0], [30.8, 246.0], [30.9, 247.0], [31.0, 247.0], [31.1, 247.0], [31.2, 248.0], [31.3, 248.0], [31.4, 248.0], [31.5, 248.0], [31.6, 248.0], [31.7, 249.0], [31.8, 249.0], [31.9, 249.0], [32.0, 249.0], [32.1, 249.0], [32.2, 250.0], [32.3, 250.0], [32.4, 250.0], [32.5, 250.0], [32.6, 250.0], [32.7, 251.0], [32.8, 251.0], [32.9, 251.0], [33.0, 251.0], [33.1, 252.0], [33.2, 252.0], [33.3, 252.0], [33.4, 252.0], [33.5, 252.0], [33.6, 253.0], [33.7, 253.0], [33.8, 253.0], [33.9, 253.0], [34.0, 254.0], [34.1, 254.0], [34.2, 254.0], [34.3, 254.0], [34.4, 255.0], [34.5, 255.0], [34.6, 255.0], [34.7, 255.0], [34.8, 256.0], [34.9, 256.0], [35.0, 256.0], [35.1, 256.0], [35.2, 257.0], [35.3, 257.0], [35.4, 257.0], [35.5, 258.0], [35.6, 258.0], [35.7, 258.0], [35.8, 259.0], [35.9, 259.0], [36.0, 259.0], [36.1, 260.0], [36.2, 260.0], [36.3, 261.0], [36.4, 261.0], [36.5, 262.0], [36.6, 262.0], [36.7, 262.0], [36.8, 263.0], [36.9, 263.0], [37.0, 264.0], [37.1, 264.0], [37.2, 265.0], [37.3, 266.0], [37.4, 266.0], [37.5, 267.0], [37.6, 267.0], [37.7, 268.0], [37.8, 269.0], [37.9, 269.0], [38.0, 270.0], [38.1, 271.0], [38.2, 272.0], [38.3, 274.0], [38.4, 275.0], [38.5, 276.0], [38.6, 278.0], [38.7, 280.0], [38.8, 283.0], [38.9, 285.0], [39.0, 287.0], [39.1, 290.0], [39.2, 294.0], [39.3, 298.0], [39.4, 301.0], [39.5, 303.0], [39.6, 304.0], [39.7, 305.0], [39.8, 306.0], [39.9, 306.0], [40.0, 307.0], [40.1, 307.0], [40.2, 308.0], [40.3, 308.0], [40.4, 308.0], [40.5, 309.0], [40.6, 309.0], [40.7, 309.0], [40.8, 310.0], [40.9, 310.0], [41.0, 310.0], [41.1, 310.0], [41.2, 311.0], [41.3, 311.0], [41.4, 311.0], [41.5, 311.0], [41.6, 312.0], [41.7, 312.0], [41.8, 312.0], [41.9, 312.0], [42.0, 312.0], [42.1, 313.0], [42.2, 313.0], [42.3, 313.0], [42.4, 313.0], [42.5, 314.0], [42.6, 314.0], [42.7, 314.0], [42.8, 314.0], [42.9, 315.0], [43.0, 315.0], [43.1, 315.0], [43.2, 315.0], [43.3, 316.0], [43.4, 316.0], [43.5, 316.0], [43.6, 316.0], [43.7, 317.0], [43.8, 317.0], [43.9, 317.0], [44.0, 317.0], [44.1, 318.0], [44.2, 318.0], [44.3, 318.0], [44.4, 319.0], [44.5, 319.0], [44.6, 319.0], [44.7, 320.0], [44.8, 320.0], [44.9, 320.0], [45.0, 321.0], [45.1, 321.0], [45.2, 321.0], [45.3, 322.0], [45.4, 322.0], [45.5, 322.0], [45.6, 323.0], [45.7, 323.0], [45.8, 324.0], [45.9, 324.0], [46.0, 325.0], [46.1, 325.0], [46.2, 326.0], [46.3, 326.0], [46.4, 327.0], [46.5, 327.0], [46.6, 328.0], [46.7, 328.0], [46.8, 329.0], [46.9, 330.0], [47.0, 330.0], [47.1, 331.0], [47.2, 332.0], [47.3, 333.0], [47.4, 333.0], [47.5, 334.0], [47.6, 335.0], [47.7, 336.0], [47.8, 337.0], [47.9, 338.0], [48.0, 339.0], [48.1, 340.0], [48.2, 341.0], [48.3, 343.0], [48.4, 345.0], [48.5, 346.0], [48.6, 349.0], [48.7, 351.0], [48.8, 355.0], [48.9, 359.0], [49.0, 363.0], [49.1, 364.0], [49.2, 366.0], [49.3, 367.0], [49.4, 367.0], [49.5, 368.0], [49.6, 369.0], [49.7, 370.0], [49.8, 370.0], [49.9, 371.0], [50.0, 371.0], [50.1, 371.0], [50.2, 372.0], [50.3, 372.0], [50.4, 373.0], [50.5, 373.0], [50.6, 373.0], [50.7, 374.0], [50.8, 374.0], [50.9, 374.0], [51.0, 375.0], [51.1, 375.0], [51.2, 375.0], [51.3, 376.0], [51.4, 376.0], [51.5, 376.0], [51.6, 376.0], [51.7, 377.0], [51.8, 377.0], [51.9, 377.0], [52.0, 378.0], [52.1, 378.0], [52.2, 378.0], [52.3, 378.0], [52.4, 379.0], [52.5, 379.0], [52.6, 379.0], [52.7, 380.0], [52.8, 380.0], [52.9, 380.0], [53.0, 380.0], [53.1, 381.0], [53.2, 381.0], [53.3, 381.0], [53.4, 382.0], [53.5, 382.0], [53.6, 383.0], [53.7, 383.0], [53.8, 383.0], [53.9, 384.0], [54.0, 384.0], [54.1, 384.0], [54.2, 385.0], [54.3, 385.0], [54.4, 386.0], [54.5, 386.0], [54.6, 387.0], [54.7, 387.0], [54.8, 387.0], [54.9, 388.0], [55.0, 388.0], [55.1, 389.0], [55.2, 389.0], [55.3, 390.0], [55.4, 391.0], [55.5, 391.0], [55.6, 392.0], [55.7, 393.0], [55.8, 393.0], [55.9, 394.0], [56.0, 395.0], [56.1, 395.0], [56.2, 396.0], [56.3, 397.0], [56.4, 398.0], [56.5, 400.0], [56.6, 401.0], [56.7, 402.0], [56.8, 403.0], [56.9, 405.0], [57.0, 406.0], [57.1, 408.0], [57.2, 410.0], [57.3, 412.0], [57.4, 414.0], [57.5, 416.0], [57.6, 419.0], [57.7, 422.0], [57.8, 424.0], [57.9, 426.0], [58.0, 427.0], [58.1, 428.0], [58.2, 429.0], [58.3, 430.0], [58.4, 431.0], [58.5, 431.0], [58.6, 432.0], [58.7, 432.0], [58.8, 433.0], [58.9, 433.0], [59.0, 433.0], [59.1, 433.0], [59.2, 434.0], [59.3, 434.0], [59.4, 434.0], [59.5, 435.0], [59.6, 435.0], [59.7, 435.0], [59.8, 436.0], [59.9, 436.0], [60.0, 436.0], [60.1, 437.0], [60.2, 437.0], [60.3, 437.0], [60.4, 437.0], [60.5, 438.0], [60.6, 438.0], [60.7, 438.0], [60.8, 439.0], [60.9, 439.0], [61.0, 439.0], [61.1, 439.0], [61.2, 440.0], [61.3, 440.0], [61.4, 440.0], [61.5, 441.0], [61.6, 441.0], [61.7, 441.0], [61.8, 442.0], [61.9, 442.0], [62.0, 442.0], [62.1, 443.0], [62.2, 443.0], [62.3, 444.0], [62.4, 444.0], [62.5, 444.0], [62.6, 445.0], [62.7, 445.0], [62.8, 445.0], [62.9, 446.0], [63.0, 446.0], [63.1, 446.0], [63.2, 447.0], [63.3, 447.0], [63.4, 447.0], [63.5, 448.0], [63.6, 448.0], [63.7, 449.0], [63.8, 449.0], [63.9, 450.0], [64.0, 450.0], [64.1, 451.0], [64.2, 451.0], [64.3, 452.0], [64.4, 452.0], [64.5, 453.0], [64.6, 454.0], [64.7, 454.0], [64.8, 455.0], [64.9, 456.0], [65.0, 457.0], [65.1, 458.0], [65.2, 459.0], [65.3, 460.0], [65.4, 461.0], [65.5, 463.0], [65.6, 464.0], [65.7, 466.0], [65.8, 467.0], [65.9, 468.0], [66.0, 470.0], [66.1, 472.0], [66.2, 473.0], [66.3, 475.0], [66.4, 476.0], [66.5, 478.0], [66.6, 479.0], [66.7, 482.0], [66.8, 484.0], [66.9, 486.0], [67.0, 488.0], [67.1, 489.0], [67.2, 491.0], [67.3, 492.0], [67.4, 492.0], [67.5, 493.0], [67.6, 493.0], [67.7, 494.0], [67.8, 494.0], [67.9, 494.0], [68.0, 495.0], [68.1, 495.0], [68.2, 495.0], [68.3, 496.0], [68.4, 496.0], [68.5, 496.0], [68.6, 496.0], [68.7, 497.0], [68.8, 497.0], [68.9, 497.0], [69.0, 497.0], [69.1, 498.0], [69.2, 498.0], [69.3, 498.0], [69.4, 498.0], [69.5, 498.0], [69.6, 498.0], [69.7, 499.0], [69.8, 499.0], [69.9, 499.0], [70.0, 499.0], [70.1, 499.0], [70.2, 500.0], [70.3, 500.0], [70.4, 500.0], [70.5, 500.0], [70.6, 500.0], [70.7, 500.0], [70.8, 500.0], [70.9, 501.0], [71.0, 501.0], [71.1, 501.0], [71.2, 501.0], [71.3, 501.0], [71.4, 501.0], [71.5, 501.0], [71.6, 502.0], [71.7, 502.0], [71.8, 502.0], [71.9, 502.0], [72.0, 502.0], [72.1, 502.0], [72.2, 503.0], [72.3, 503.0], [72.4, 503.0], [72.5, 503.0], [72.6, 503.0], [72.7, 503.0], [72.8, 503.0], [72.9, 504.0], [73.0, 504.0], [73.1, 504.0], [73.2, 504.0], [73.3, 504.0], [73.4, 504.0], [73.5, 504.0], [73.6, 504.0], [73.7, 505.0], [73.8, 505.0], [73.9, 505.0], [74.0, 505.0], [74.1, 505.0], [74.2, 505.0], [74.3, 505.0], [74.4, 505.0], [74.5, 506.0], [74.6, 506.0], [74.7, 506.0], [74.8, 506.0], [74.9, 506.0], [75.0, 506.0], [75.1, 506.0], [75.2, 506.0], [75.3, 507.0], [75.4, 507.0], [75.5, 507.0], [75.6, 507.0], [75.7, 507.0], [75.8, 507.0], [75.9, 507.0], [76.0, 508.0], [76.1, 508.0], [76.2, 508.0], [76.3, 508.0], [76.4, 508.0], [76.5, 508.0], [76.6, 508.0], [76.7, 509.0], [76.8, 509.0], [76.9, 509.0], [77.0, 509.0], [77.1, 509.0], [77.2, 509.0], [77.3, 509.0], [77.4, 510.0], [77.5, 510.0], [77.6, 510.0], [77.7, 510.0], [77.8, 510.0], [77.9, 510.0], [78.0, 510.0], [78.1, 511.0], [78.2, 511.0], [78.3, 511.0], [78.4, 511.0], [78.5, 511.0], [78.6, 511.0], [78.7, 511.0], [78.8, 511.0], [78.9, 512.0], [79.0, 512.0], [79.1, 512.0], [79.2, 512.0], [79.3, 512.0], [79.4, 512.0], [79.5, 513.0], [79.6, 513.0], [79.7, 513.0], [79.8, 513.0], [79.9, 513.0], [80.0, 514.0], [80.1, 514.0], [80.2, 514.0], [80.3, 514.0], [80.4, 514.0], [80.5, 514.0], [80.6, 515.0], [80.7, 515.0], [80.8, 515.0], [80.9, 515.0], [81.0, 515.0], [81.1, 516.0], [81.2, 516.0], [81.3, 516.0], [81.4, 516.0], [81.5, 516.0], [81.6, 517.0], [81.7, 517.0], [81.8, 517.0], [81.9, 517.0], [82.0, 517.0], [82.1, 518.0], [82.2, 518.0], [82.3, 518.0], [82.4, 518.0], [82.5, 519.0], [82.6, 519.0], [82.7, 519.0], [82.8, 520.0], [82.9, 520.0], [83.0, 520.0], [83.1, 520.0], [83.2, 521.0], [83.3, 521.0], [83.4, 521.0], [83.5, 521.0], [83.6, 522.0], [83.7, 522.0], [83.8, 522.0], [83.9, 523.0], [84.0, 523.0], [84.1, 523.0], [84.2, 523.0], [84.3, 524.0], [84.4, 524.0], [84.5, 524.0], [84.6, 525.0], [84.7, 525.0], [84.8, 525.0], [84.9, 526.0], [85.0, 526.0], [85.1, 526.0], [85.2, 527.0], [85.3, 527.0], [85.4, 527.0], [85.5, 527.0], [85.6, 528.0], [85.7, 528.0], [85.8, 528.0], [85.9, 529.0], [86.0, 529.0], [86.1, 529.0], [86.2, 529.0], [86.3, 530.0], [86.4, 530.0], [86.5, 530.0], [86.6, 530.0], [86.7, 531.0], [86.8, 531.0], [86.9, 531.0], [87.0, 532.0], [87.1, 532.0], [87.2, 532.0], [87.3, 532.0], [87.4, 533.0], [87.5, 533.0], [87.6, 533.0], [87.7, 533.0], [87.8, 534.0], [87.9, 534.0], [88.0, 534.0], [88.1, 534.0], [88.2, 535.0], [88.3, 535.0], [88.4, 535.0], [88.5, 536.0], [88.6, 536.0], [88.7, 536.0], [88.8, 537.0], [88.9, 537.0], [89.0, 537.0], [89.1, 538.0], [89.2, 538.0], [89.3, 538.0], [89.4, 539.0], [89.5, 539.0], [89.6, 539.0], [89.7, 539.0], [89.8, 540.0], [89.9, 540.0], [90.0, 540.0], [90.1, 541.0], [90.2, 541.0], [90.3, 542.0], [90.4, 542.0], [90.5, 543.0], [90.6, 543.0], [90.7, 544.0], [90.8, 544.0], [90.9, 544.0], [91.0, 545.0], [91.1, 545.0], [91.2, 546.0], [91.3, 546.0], [91.4, 547.0], [91.5, 547.0], [91.6, 548.0], [91.7, 548.0], [91.8, 549.0], [91.9, 549.0], [92.0, 550.0], [92.1, 550.0], [92.2, 551.0], [92.3, 552.0], [92.4, 552.0], [92.5, 553.0], [92.6, 554.0], [92.7, 555.0], [92.8, 556.0], [92.9, 557.0], [93.0, 558.0], [93.1, 559.0], [93.2, 560.0], [93.3, 561.0], [93.4, 563.0], [93.5, 564.0], [93.6, 565.0], [93.7, 567.0], [93.8, 568.0], [93.9, 569.0], [94.0, 571.0], [94.1, 572.0], [94.2, 574.0], [94.3, 576.0], [94.4, 578.0], [94.5, 580.0], [94.6, 582.0], [94.7, 584.0], [94.8, 586.0], [94.9, 588.0], [95.0, 590.0], [95.1, 591.0], [95.2, 593.0], [95.3, 594.0], [95.4, 595.0], [95.5, 597.0], [95.6, 598.0], [95.7, 599.0], [95.8, 600.0], [95.9, 602.0], [96.0, 603.0], [96.1, 605.0], [96.2, 607.0], [96.3, 609.0], [96.4, 611.0], [96.5, 615.0], [96.6, 617.0], [96.7, 621.0], [96.8, 626.0], [96.9, 637.0], [97.0, 646.0], [97.1, 655.0], [97.2, 660.0], [97.3, 664.0], [97.4, 668.0], [97.5, 678.0], [97.6, 689.0], [97.7, 716.0], [97.8, 728.0], [97.9, 741.0], [98.0, 766.0], [98.1, 842.0], [98.2, 853.0], [98.3, 867.0], [98.4, 888.0], [98.5, 967.0], [98.6, 976.0], [98.7, 981.0], [98.8, 985.0], [98.9, 990.0], [99.0, 997.0], [99.1, 1004.0], [99.2, 1010.0], [99.3, 1018.0], [99.4, 1031.0], [99.5, 1051.0], [99.6, 1072.0], [99.7, 1098.0], [99.8, 1138.0], [99.9, 1280.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 50511.0, "series": [{"data": [[0.0, 26911.0], [2100.0, 1.0], [2300.0, 1.0], [600.0, 3777.0], [700.0, 801.0], [200.0, 23927.0], [800.0, 753.0], [900.0, 1192.0], [1000.0, 1328.0], [1100.0, 306.0], [300.0, 33901.0], [1200.0, 104.0], [1300.0, 27.0], [1400.0, 68.0], [1500.0, 35.0], [100.0, 26875.0], [400.0, 27050.0], [1600.0, 25.0], [1700.0, 3.0], [1800.0, 1.0], [1900.0, 4.0], [500.0, 50511.0], [2000.0, 1.0]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 69.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 140005.0, "series": [{"data": [[0.0, 140005.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 57528.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 69.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 1.0, "minX": 1.79740674E12, "maxY": 400.0, "series": [{"data": [[1.79740692E12, 341.11324150046147], [1.79740674E12, 49.94555286220395], [1.79740704E12, 392.40351213894985], [1.79740686E12, 216.4582097252672], [1.79740698E12, 400.0], [1.7974068E12, 97.09602793539878]], "isOverall": false, "label": "阶梯式加压-用户列表-400-ThreadStarter", "isController": false}, {"data": [[1.79740674E12, 1.0]], "isOverall": false, "label": "登录获取token", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740704E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 22.5, "minX": 1.0, "maxY": 966.0, "series": [{"data": [[2.0, 475.0], [3.0, 479.0], [6.0, 479.3333333333333], [7.0, 482.0], [10.0, 479.0], [11.0, 487.0], [12.0, 486.0], [13.0, 487.0], [14.0, 488.0], [16.0, 487.5], [17.0, 487.0], [19.0, 486.0], [20.0, 111.39999999999999], [21.0, 488.0], [22.0, 485.0], [23.0, 22.5], [24.0, 486.0], [25.0, 332.0], [28.0, 489.6666666666667], [29.0, 491.0], [31.0, 491.5], [32.0, 492.0], [34.0, 338.6666666666667], [35.0, 491.0], [36.0, 493.0], [38.0, 485.0], [41.0, 190.0], [40.0, 722.0], [43.0, 495.0], [44.0, 961.0], [48.0, 498.25], [50.0, 64.93041317179305], [52.0, 79.0], [53.0, 501.5], [55.0, 143.83333333333334], [54.0, 500.5], [58.0, 651.6666666666666], [61.0, 500.0], [60.0, 499.0], [64.0, 291.0], [67.0, 506.0], [66.0, 499.25], [71.0, 964.0], [70.0, 503.0], [69.0, 501.0], [68.0, 504.0], [75.0, 503.0], [74.0, 496.0], [73.0, 499.0], [72.0, 500.0], [77.0, 495.0], [83.0, 503.1666666666667], [82.0, 495.0], [87.0, 503.0], [86.0, 502.0], [85.0, 503.0], [84.0, 504.0], [91.0, 497.5], [89.0, 499.0], [88.0, 966.0], [92.0, 306.0], [95.0, 365.0], [93.0, 506.0], [96.0, 111.0], [97.0, 497.5], [100.0, 138.3187013417255], [101.0, 426.2], [103.0, 501.0], [107.0, 134.0], [106.0, 499.0], [105.0, 501.0], [111.0, 493.0], [108.0, 503.5], [114.0, 505.0], [112.0, 497.0], [118.0, 314.12500000000006], [119.0, 255.66666666666669], [116.0, 500.0], [120.0, 501.0], [126.0, 503.0], [125.0, 595.4], [129.0, 507.0], [128.0, 730.0], [143.0, 500.5], [138.0, 497.3333333333333], [150.0, 211.72028993650662], [146.0, 495.0], [145.0, 501.6666666666667], [158.0, 501.6666666666667], [152.0, 498.5], [161.0, 201.0], [165.0, 330.85714285714283], [167.0, 498.0], [162.0, 503.0], [168.0, 195.0], [175.0, 499.8], [170.0, 500.6666666666667], [169.0, 498.0], [178.0, 207.0], [181.0, 503.0], [180.0, 504.0], [179.0, 504.0], [177.0, 502.0], [191.0, 499.5], [187.0, 500.0], [185.0, 500.5], [197.0, 504.5], [195.0, 502.3333333333333], [193.0, 501.0], [200.0, 256.86195769092836], [206.0, 263.0], [207.0, 262.0], [205.0, 502.0], [204.0, 498.6666666666667], [201.0, 499.0], [208.0, 441.5], [215.0, 425.6666666666667], [213.0, 503.0], [209.0, 501.0], [220.0, 444.5], [221.0, 501.0], [218.0, 503.0], [216.0, 505.0], [224.0, 274.5], [231.0, 350.6666666666667], [228.0, 511.0], [227.0, 662.0], [238.0, 501.0], [237.0, 502.0], [236.0, 504.0], [235.0, 506.0], [233.0, 500.75], [240.0, 367.6], [242.0, 279.0], [245.0, 278.0], [247.0, 502.0], [246.0, 600.6], [241.0, 502.0], [250.0, 319.8573106582922], [255.0, 504.0], [254.0, 507.0], [253.0, 507.0], [252.0, 500.0], [251.0, 505.0], [271.0, 500.0], [269.0, 507.0], [267.0, 504.0], [266.0, 506.0], [265.0, 508.6666666666667], [262.0, 507.0], [260.0, 508.0], [259.0, 504.3333333333333], [256.0, 504.0], [286.0, 500.0], [285.0, 501.0], [284.0, 507.5], [282.0, 505.25], [278.0, 503.6666666666667], [275.0, 503.0], [274.0, 502.0], [301.0, 458.0], [300.0, 384.9258962868124], [302.0, 504.0], [299.0, 504.0], [298.0, 500.3333333333333], [295.0, 500.0], [294.0, 500.0], [293.0, 500.6], [291.0, 503.0], [288.0, 501.0], [305.0, 547.0], [317.0, 381.0], [319.0, 497.6666666666667], [316.0, 497.0], [307.0, 495.3333333333333], [315.0, 498.0], [313.0, 744.5], [311.0, 500.0], [304.0, 496.5], [310.0, 497.0], [308.0, 500.0], [334.0, 441.5], [325.0, 383.2857142857143], [331.0, 443.0], [335.0, 390.0], [333.0, 496.5], [330.0, 744.5], [328.0, 816.0], [322.0, 496.0], [321.0, 499.5], [348.0, 620.0], [346.0, 393.3333333333333], [350.0, 448.22980095174665], [351.0, 456.0], [344.0, 495.3333333333333], [341.0, 494.0], [340.0, 491.0], [338.0, 492.0], [336.0, 495.5], [355.0, 245.5], [354.0, 240.5], [353.0, 494.0], [352.0, 494.0], [367.0, 459.0], [365.0, 494.2], [360.0, 491.0], [359.0, 489.0], [358.0, 491.0], [357.0, 493.0], [356.0, 487.3333333333333], [376.0, 472.0], [378.0, 570.25], [397.0, 495.2], [394.0, 616.0], [396.0, 497.0], [391.0, 498.0], [390.0, 499.25], [389.0, 501.0], [388.0, 493.75], [387.0, 493.75], [384.0, 498.5], [400.0, 529.3706797681368], [1.0, 340.0]], "isOverall": false, "label": "HTTP Request", "isController": false}, {"data": [[266.2490055768693, 349.96689810831367]], "isOverall": false, "label": "HTTP Request-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 400.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 34326.85, "minX": 1.79740674E12, "maxY": 5714819.066666666, "series": [{"data": [[1.79740692E12, 5714819.066666666], [1.79740674E12, 656595.9], [1.79740704E12, 1275854.5666666667], [1.79740686E12, 5695172.55], [1.79740698E12, 5520439.883333334], [1.7974068E12, 5329231.4]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79740692E12, 298745.6], [1.79740674E12, 34326.85], [1.79740704E12, 66694.4], [1.79740686E12, 297715.2], [1.79740698E12, 288582.4], [1.7974068E12, 278585.6]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740704E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 66.52796420581677, "minX": 1.79740674E12, "maxY": 535.5796948469399, "series": [{"data": [[1.79740692E12, 436.99648664281403], [1.79740674E12, 66.52796420581677], [1.79740704E12, 535.5796948469399], [1.79740686E12, 277.76824025108664], [1.79740698E12, 531.8613248763539], [1.7974068E12, 135.86542305129962]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740704E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 66.45935868754641, "minX": 1.79740674E12, "maxY": 535.5071490260033, "series": [{"data": [[1.79740692E12, 436.91750037490215], [1.79740674E12, 66.45935868754641], [1.79740704E12, 535.5071490260033], [1.79740686E12, 277.6929575648133], [1.79740698E12, 531.7842363221097], [1.7974068E12, 135.78871556893182]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740704E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.003742443143652255, "minX": 1.79740674E12, "maxY": 0.026099925428784466, "series": [{"data": [[1.79740692E12, 0.009747423895113466], [1.79740674E12, 0.026099925428784466], [1.79740704E12, 0.003742443143652255], [1.79740686E12, 0.008018401478997317], [1.79740698E12, 0.00729635625734624], [1.7974068E12, 0.007604125984975561]], "isOverall": false, "label": "HTTP Request", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740704E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 17.0, "minX": 1.79740674E12, "maxY": 2357.0, "series": [{"data": [[1.79740692E12, 1956.0], [1.79740674E12, 203.0], [1.79740704E12, 2004.0], [1.79740686E12, 1412.0], [1.79740698E12, 2357.0], [1.7974068E12, 945.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79740692E12, 525.0], [1.79740674E12, 86.0], [1.79740704E12, 599.0], [1.79740686E12, 351.0], [1.79740698E12, 655.0], [1.7974068E12, 272.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79740692E12, 988.0], [1.79740674E12, 125.0], [1.79740704E12, 1105.0], [1.79740686E12, 626.0], [1.79740698E12, 1153.0], [1.7974068E12, 428.9900000000016]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79740692E12, 541.0], [1.79740674E12, 102.0], [1.79740704E12, 967.0], [1.79740686E12, 391.0], [1.79740698E12, 696.0], [1.7974068E12, 343.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79740692E12, 23.0], [1.79740674E12, 17.0], [1.79740704E12, 26.0], [1.79740686E12, 20.0], [1.79740698E12, 22.0], [1.7974068E12, 20.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79740692E12, 471.0], [1.79740674E12, 63.0], [1.79740704E12, 529.0], [1.79740686E12, 318.0], [1.79740698E12, 538.0], [1.7974068E12, 183.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740704E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 53.0, "minX": 115.0, "maxY": 667.0, "series": [{"data": [[115.0, 78.0], [415.0, 382.0], [447.0, 317.0], [459.0, 209.0], [500.0, 273.0], [565.0, 82.0], [569.0, 175.0], [561.0, 276.0], [607.0, 74.0], [590.0, 667.0], [629.0, 77.0], [626.0, 75.0], [638.0, 152.0], [610.0, 205.5], [623.0, 241.0], [637.0, 240.0], [608.0, 657.5], [668.0, 72.0], [669.0, 75.0], [662.0, 147.0], [642.0, 147.0], [666.0, 598.0], [671.0, 594.0], [641.0, 604.0], [648.0, 616.5], [678.0, 143.0], [673.0, 215.0], [687.0, 470.0], [686.0, 573.5], [691.0, 580.0], [700.0, 579.0], [689.0, 571.0], [706.0, 132.0], [717.0, 100.0], [725.0, 84.0], [726.0, 552.0], [727.0, 559.0], [712.0, 136.0], [713.0, 562.0], [716.0, 550.0], [719.0, 138.0], [704.0, 568.0], [722.0, 137.0], [718.0, 193.0], [721.0, 250.0], [733.0, 261.0], [732.0, 550.0], [731.0, 548.0], [730.0, 546.0], [735.0, 400.0], [765.0, 273.0], [749.0, 155.0], [748.0, 420.0], [744.0, 534.0], [747.0, 532.0], [750.0, 267.0], [757.0, 222.0], [758.0, 427.5], [759.0, 417.0], [751.0, 151.0], [761.0, 216.0], [760.0, 528.0], [763.0, 521.0], [753.0, 131.0], [754.0, 328.0], [752.0, 339.0], [767.0, 332.0], [766.0, 450.0], [755.0, 224.5], [756.0, 260.5], [738.0, 206.0], [737.0, 552.0], [739.0, 542.0], [743.0, 524.5], [773.0, 95.0], [785.0, 257.0], [788.0, 395.5], [790.0, 439.0], [791.0, 503.0], [789.0, 329.0], [776.0, 329.0], [777.0, 387.0], [794.0, 316.0], [774.0, 511.0], [775.0, 320.0], [792.0, 326.5], [793.0, 490.0], [786.0, 261.0], [787.0, 498.0], [781.0, 151.0], [771.0, 314.0], [770.0, 515.0], [769.0, 480.0], [772.0, 509.0], [768.0, 411.5], [783.0, 509.0], [782.0, 446.0], [780.0, 284.0], [779.0, 219.0], [778.0, 310.0], [798.0, 375.0], [784.0, 506.0], [799.0, 448.0], [797.0, 312.0], [795.0, 314.5], [796.0, 186.0], [802.0, 200.0], [806.0, 60.0], [805.0, 506.0], [825.0, 60.0], [830.0, 60.0], [810.0, 61.0], [817.0, 60.0], [813.0, 185.0], [800.0, 347.0], [801.0, 501.0], [804.0, 311.0], [803.0, 377.0], [860.0, 57.0], [881.0, 56.0], [884.0, 56.0], [869.0, 57.0], [897.0, 55.0], [923.0, 53.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 923.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 53.0, "minX": 115.0, "maxY": 667.0, "series": [{"data": [[115.0, 78.0], [415.0, 382.0], [447.0, 317.0], [459.0, 209.0], [500.0, 273.0], [565.0, 82.0], [569.0, 175.0], [561.0, 276.0], [607.0, 74.0], [590.0, 667.0], [629.0, 77.0], [626.0, 75.0], [638.0, 152.0], [610.0, 205.0], [623.0, 241.0], [637.0, 240.0], [608.0, 657.0], [668.0, 72.0], [669.0, 75.0], [662.0, 147.0], [642.0, 147.0], [666.0, 598.0], [671.0, 594.0], [641.0, 603.0], [648.0, 616.0], [678.0, 143.0], [673.0, 215.0], [687.0, 470.0], [686.0, 573.5], [691.0, 580.0], [700.0, 579.0], [689.0, 571.0], [706.0, 132.0], [717.0, 100.0], [725.0, 84.0], [726.0, 552.0], [727.0, 559.0], [712.0, 136.0], [713.0, 562.0], [716.0, 550.0], [719.0, 138.0], [704.0, 568.0], [722.0, 137.0], [718.0, 193.0], [721.0, 249.0], [733.0, 261.0], [732.0, 550.0], [731.0, 548.0], [730.0, 546.0], [735.0, 400.0], [765.0, 273.0], [749.0, 155.0], [748.0, 420.0], [744.0, 534.0], [747.0, 532.0], [750.0, 267.0], [757.0, 222.0], [758.0, 427.5], [759.0, 417.0], [751.0, 151.0], [761.0, 216.0], [760.0, 528.0], [763.0, 521.0], [753.0, 131.0], [754.0, 328.0], [752.0, 339.0], [767.0, 332.0], [766.0, 450.0], [755.0, 224.5], [756.0, 260.0], [738.0, 206.0], [737.0, 552.0], [739.0, 542.0], [743.0, 524.0], [773.0, 95.0], [785.0, 257.0], [788.0, 395.0], [790.0, 439.0], [791.0, 503.0], [789.0, 329.0], [776.0, 329.0], [777.0, 387.0], [794.0, 316.0], [774.0, 511.0], [775.0, 320.0], [792.0, 326.5], [793.0, 490.0], [786.0, 261.0], [787.0, 498.0], [781.0, 151.0], [771.0, 314.0], [770.0, 515.0], [769.0, 480.0], [772.0, 508.0], [768.0, 411.0], [783.0, 509.0], [782.0, 446.0], [780.0, 283.0], [779.0, 219.0], [778.0, 310.0], [798.0, 375.0], [784.0, 506.0], [799.0, 448.0], [797.0, 312.0], [795.0, 314.0], [796.0, 186.0], [802.0, 200.0], [806.0, 60.0], [805.0, 506.0], [825.0, 60.0], [830.0, 60.0], [810.0, 61.0], [817.0, 60.0], [813.0, 185.0], [800.0, 347.0], [801.0, 501.0], [804.0, 311.0], [803.0, 377.0], [860.0, 57.0], [881.0, 56.0], [884.0, 56.0], [869.0, 57.0], [897.0, 55.0], [923.0, 53.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 923.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 90.21666666666667, "minX": 1.79740674E12, "maxY": 779.6666666666666, "series": [{"data": [[1.79740692E12, 779.6666666666666], [1.79740674E12, 90.21666666666667], [1.79740704E12, 167.01666666666668], [1.79740686E12, 777.7833333333333], [1.79740698E12, 751.5166666666667], [1.7974068E12, 727.1666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740704E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 89.4, "minX": 1.79740674E12, "maxY": 777.9833333333333, "series": [{"data": [[1.79740692E12, 777.9833333333333], [1.79740674E12, 89.4], [1.79740704E12, 173.68333333333334], [1.79740686E12, 775.3], [1.79740698E12, 751.5166666666667], [1.7974068E12, 725.4833333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79740704E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 89.4, "minX": 1.79740674E12, "maxY": 777.9833333333333, "series": [{"data": [[1.79740692E12, 777.9833333333333], [1.79740674E12, 89.4], [1.79740704E12, 173.68333333333334], [1.79740686E12, 775.3], [1.79740698E12, 751.5166666666667], [1.7974068E12, 725.4833333333333]], "isOverall": false, "label": "HTTP Request-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740704E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 89.4, "minX": 1.79740674E12, "maxY": 777.9833333333333, "series": [{"data": [[1.79740692E12, 777.9833333333333], [1.79740674E12, 89.4], [1.79740704E12, 173.68333333333334], [1.79740686E12, 775.3], [1.79740698E12, 751.5166666666667], [1.7974068E12, 725.4833333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79740704E12, "title": "Total Transactions Per Second"}},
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

