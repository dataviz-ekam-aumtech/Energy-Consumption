---
title: Consumption known knowns
---


```sql filter1
select max(totalservices) as "Total Services" 
from comsumptione.energy
where circle like '${inputs.circle.value}'
```

```sql filter2
select max(billedservices) as "Billed services"
from comsumptione.energy
where circle like '${inputs.circle.value}'
```

```sql filter3
select max(units) as units
from comsumptione.energy
where circle like '${inputs.circle.value}'
```

```sql filter4
select max(load) as load
from comsumptione.energy
where circle like '${inputs.circle.value}'
```

```sql circle
select distinct circle 
from comsumptione.energy
```



```sql columnchart
select division, sum(totalservices) AS "Total Services"
from comsumptione.energy
where circle like '${inputs.circle.value}'
group by division, circle
```

```sql treemap
SELECT 
    catdesc, 
    SUM(billedservices) AS "Billed Services"
FROM 
    comsumptione.energy
WHERE  
    TRIM(LOWER(catdesc)) NOT IN ('domestic', 'non domestic')  
    AND circle LIKE '${inputs.circle.value}'
GROUP BY 
    catdesc
ORDER BY 
    catdesc ASC
LIMIT 5
```


```sql test_data
select catdesc as name, "Billed Services" as value
from ${treemap}

```


```sql donut
select division,sum(totalservices)*100 as "Total Services"
from comsumptione.energy
where circle like '${inputs.circle.value}'
group by 1
```

```sql donut_data
select division as name, "Total Services" as value
from ${donut}
```

<style>
.bar-chart-container {
    border-radius: 10px;
    box-shadow: 6px 7px 30px rgba(5, 0, 0, 0.1);
    padding: 23px;
    margin: 20px;
    background-color: #FFF8E6;
}
.main-container{
    border-radius: 10px;
    box-shadow: 6px 7px 30px rgba(5, 0, 0, 0.1);
    padding: 23px;
    margin: 20px;
    background-color:rgb(159, 155, 152);
}
  .kpi-container2{
    border-radius: 10px;
    box-shadow: 6px 7px 30px rgba(5, 0, 0, 0.1);
    padding: 23px;
    margin: 20px;
    text-align:center;
    background-color:white;
   
  }
  /* Container to hold the carousel items */
.carousel-container {
  position: relative;
  overflow: hidden; /* Hide elements that are out of bounds */

}

/* Styling for each carousel item */
.carousel-item {
  display: none; /* Hide all items by default */
  transition: transform 0.5s ease-in-out; /* Smooth transition for sliding */
}
.carousel-item2 {
  
  transition: transform 0.5s ease-in-out; /* Smooth transition for sliding */
}
.carousel-item3 {
  
  transition: transform 0.5s ease-in-out; /* Smooth transition for sliding */
}
.none{
display: none; /* Hide all items by default */
}

.carousel-item.active {
  display: block; /* Show the active item */
}

/* Pagination controls (optional) */
.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.button {
  cursor: pointer;
  border: none;
  padding: 10px 15px;
  margin: 0 5px;
  border-radius: 5px;
}

.button:hover {
  background-color: #B2C9AD;
}

</style>





<div class="main-container">
  <h2 style="text-align: center;font-weight:bold; font-size: 26px; margin-bottom: 25px;">Energy Consumption Known Knowns</h2>

<Grid cols=5>

  <div class="kpi-container2">
<BigValue 
  data={filter1}
  value="Total Services"
 
/>
</div>

  <div class="kpi-container2">
<BigValue 
  data={filter2} 
  value="Billed services"
 
/>
</div>

  <div class="kpi-container2">
<BigValue 
  data={filter3} 
  value=units
 
/>
</div>

<div class="kpi-container2">
<BigValue 
  data={filter4} 
  value=load
 
/>
</div>


  <div class="kpi-container2">
<Dropdown
    name=circle
    data={circle}
    value=circle
    title=Circle
/>
</div>




</Grid>
<div id="CircleWiseServicesCarousel" class="carousel slide bar-chart-container" data-bs-ride="carousel" style="background-color: #f9f9f9; padding: 20px; border-radius: 12px;">
  <!-- Carousel Indicators -->
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#CircleWiseServicesCarousel" data-bs-slide-to="0" class="active"></button>
    <button type="button" data-bs-target="#CircleWiseServicesCarousel" data-bs-slide-to="1"></button>
    <button type="button" data-bs-target="#CircleWiseServicesCarousel" data-bs-slide-to="2"></button>
    <button type="button" data-bs-target="#CircleWiseServicesCarousel" data-bs-slide-to="3"></button>
  </div>

  <!-- Carousel Slides -->
  <div class="carousel-inner">
    <!-- Chart Slide -->
    <div class="carousel-item active" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">Circle-Wise Distribution of Total Services</h2>
      <BarChart 
        data={columnchart}
        x="division"
        y="Total Services"
        colorPalette={["#5A6C57", "#A8CD89"]}
        aria-label="Bar chart showing Circle-Wise Distribution of Total Services"
      />
    </div>

    <!-- English Story -->
    <div class="carousel-item" id="circle-services-story-en" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">Circle-Wise Distribution of Total Services</h2>
      <ul style="padding-left: 20px;">
        <li>This dataset captures energy consumption-based services distributed across various electricity divisions in Telangana.</li>
        <li>The data sources include TG-NPDCL and TGSPDCL, reflecting Northern and Southern zones.</li>
        <li>It encompasses services related to agricultural energy, temporary supply, electric vehicle charging, and non-domestic commercial usage.</li>
        <li>Each division within a circle represents a unique consumption pattern contributing to regional energy demand.</li>
        <li>The bar chart helps identify divisions with the highest concentration of services.</li>
        <li>Analysis of this data supports planning for grid management and demand forecasting.</li>
        <li>Divisions with heavy agricultural load differ from urban-centric EV charging divisions.</li>
        <li>The dataset is structured by circle and division, providing clarity at sub-district levels.</li>
        <li>This empowers policymakers to plan renewable or temporary expansions accordingly.</li>
        <li>The total services refer to metered connections and energy points tracked under these categories.</li>
        <li>The TG-NPDCL coverage includes agricultural and rural-focused services since January 2019.</li>
        <li>The TGSPDCL datasets include more urban and temporary services since mid-2021.</li>
        <li>The EV charging services have emerged as a growing category post-2023.</li>
        <li>Users can filter services by circle name for focused insights.</li>
        <li>High consumption circles may indicate infrastructural gaps or higher economic activity.</li>
        <li>Division-wise representation enables actionable planning for infrastructure upgrades.</li>
        <li>This energy distribution story complements smart grid development and energy audits.</li>
        <li>Southern zones show variation due to mixed consumer types in dense urban clusters.</li>
        <li>Northern zones reflect a more agriculture-centric service pattern.</li>
        <li>Collectively, this dataset is essential for energy policy and consumption modeling in Telangana.</li>
      </ul>
    </div>

    <!-- Telugu Story -->
    <div class="carousel-item" id="circle-services-story-te" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">వృత్తాల వారీగా మొత్తం సేవల పంపిణీ</h2>
      <ul style="padding-left: 20px;">
        <li>ఈ డేటాసెట్ తెలంగాణలోని వివిధ విద్యుత్ విభాగాలలోని సేవల పంపిణీని చూపుతుంది.</li>
        <li>డేటా TG-NPDCL మరియు TGSPDCL సంస్థల నుండి తీసుకోబడింది.</li>
        <li>ఇది వ్యవసాయ విద్యుత్, తాత్కాలిక సరఫరా, ఈవి ఛార్జింగ్, వాణిజ్య వినియోగ సేవలను కవర్ చేస్తుంది.</li>
        <li>ప్రతి విభాగం ప్రాంతీయ విద్యుత్ వినియోగాన్ని ప్రతిబింబిస్తుంది.</li>
        <li>బార్ చార్ట్ ద్వారా అధిక సేవల గల విభాగాలను గుర్తించవచ్చు.</li>
        <li>ఈ డేటా గ్రిడ్ నిర్వహణకు మరియు డిమాండ్ అంచనాకు ఉపయుక్తంగా ఉంటుంది.</li>
        <li>వ్యవసాయ ఆధారిత విభాగాలు నగర కేంద్ర EV వినియోగం విభాగాల నుండి భిన్నంగా ఉంటాయి.</li>
        <li>వృత్తం మరియు విభాగం ఆధారంగా డేటా వర్గీకరించబడింది.</li>
        <li>ఇది పాలసీ మేకర్స్‌కు ప్రణాళిక చేయడంలో సహాయపడుతుంది.</li>
        <li>మొత్తం సేవలు అంటే మీటర్ కనెక్షన్లు మరియు tracked energy points.</li>
        <li>TG-NPDCL వ్యవసాయ మరియు గ్రామీణ సేవలపై దృష్టి పెడుతుంది.</li>
        <li>TGSPDCL పట్టణ మరియు తాత్కాలిక వినియోగ డేటాను అందిస్తుంది.</li>
        <li>ఈవి ఛార్జింగ్ సేవలు 2023 తరువాత పెరుగుతున్నాయి.</li>
        <li>వృత్తాల పేరుతో ఫిల్టర్ చేయగల సామర్థ్యం ఉంది.</li>
        <li>అధిక వినియోగ ప్రాంతాలు మౌలిక వసతుల లోపాన్ని చూపవచ్చు.</li>
        <li>విభాగాల ప్రాతినిధ్యం మౌలిక వసతుల అభివృద్ధికి దోహదపడుతుంది.</li>
        <li>ఈ కథనం స్మార్ట్ గ్రిడ్ అభివృద్ధికి తోడ్పడుతుంది.</li>
        <li>దక్షిణ ప్రాంతాల్లో వినియోగ తేడాలు ఉన్నాయి.</li>
        <li>ఉత్తర ప్రాంతాలు వ్యవసాయ సేవలపై ఆధారపడి ఉంటాయి.</li>
        <li>ఇది తెలంగాణ విద్యుత్ విధానానికి కీలకమైన డేటా.</li>
      </ul>
    </div>

    <!-- Hindi Story -->
    <div class="carousel-item" id="circle-services-story-hi" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">सर्कल-वार कुल सेवाओं का वितरण</h2>
      <ul style="padding-left: 20px;">
        <li>यह डाटा तेलंगाना के विभिन्न बिजली डिवीजनों में सेवा वितरण को दर्शाता है।</li>
        <li>डेटा TG-NPDCL और TGSPDCL से एकत्र किया गया है।</li>
        <li>यह कृषि, अस्थायी आपूर्ति, ईवी चार्जिंग, और गैर-घरेलू उपयोग सेवाओं को शामिल करता है।</li>
        <li>प्रत्येक डिवीजन क्षेत्रीय बिजली उपयोग पैटर्न दर्शाता है।</li>
        <li>बार चार्ट सबसे अधिक सेवा वाले डिवीजनों को पहचानने में मदद करता है।</li>
        <li>यह डेटा ग्रिड प्रबंधन और मांग पूर्वानुमान के लिए सहायक है।</li>
        <li>कृषि आधारित और शहरी आधारित डिवीजनों में अंतर स्पष्ट होता है।</li>
        <li>डेटा सर्कल और डिवीजन के आधार पर व्यवस्थित है।</li>
        <li>यह नीति निर्धारकों को योजना बनाने में मदद करता है।</li>
        <li>कुल सेवाओं में मीटर कनेक्शन और एनर्जी पॉइंट्स शामिल हैं।</li>
        <li>TG-NPDCL मुख्यतः ग्रामीण और कृषि सेवाएं प्रदान करता है।</li>
        <li>TGSPDCL शहरी और अस्थायी खपत डाटा देता है।</li>
        <li>ईवी चार्जिंग सेवाएं 2023 के बाद तेजी से बढ़ी हैं।</li>
        <li>उपयोगकर्ता सर्कल नाम द्वारा डेटा फ़िल्टर कर सकते हैं।</li>
        <li>अधिक खपत वाले सर्कल में अवसंरचना की कमी हो सकती है।</li>
        <li>डिवीजन वाइज जानकारी बुनियादी ढांचे के उन्नयन के लिए उपयोगी है।</li>
        <li>यह डेटा स्मार्ट ग्रिड और ऊर्जा ऑडिट के लिए महत्वपूर्ण है।</li>
        <li>दक्षिणी क्षेत्र में मिश्रित उपभोक्ता प्रकारों के कारण विविधता दिखती है।</li>
        <li>उत्तरी क्षेत्र कृषि सेवा पैटर्न दर्शाते हैं।</li>
        <li>यह तेलंगाना के ऊर्जा नीति निर्माण के लिए महत्वपूर्ण डेटा है।</li>
      </ul>
    </div>
  </div>
</div>



<Grid cols=2>
<div id="Top10BilledServicesCarousel" class="carousel slide bar-chart-container" data-bs-ride="carousel" style="background-color: #f9f9f9; padding: 20px; border-radius: 12px;">
  <!-- Carousel Indicators -->
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#Top10BilledServicesCarousel" data-bs-slide-to="0" class="active"></button>
    <button type="button" data-bs-target="#Top10BilledServicesCarousel" data-bs-slide-to="1"></button>
    <button type="button" data-bs-target="#Top10BilledServicesCarousel" data-bs-slide-to="2"></button>
    <button type="button" data-bs-target="#Top10BilledServicesCarousel" data-bs-slide-to="3"></button>
  </div>

  <!-- Carousel Slides -->
  <div class="carousel-inner">
    <!-- Chart Slide -->
    <div class="carousel-item active" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">Top 10 Areas by Billed Services</h2>
      <div id="chart-container">
        <ECharts config={{
          color: ["#5A6C57", "#A59D84","#526E48","#5A6C57", "#A59D84","#526E48","#A59D84","#9A7E6F","#A59D84","#526E48"],
          title: { left: 'center' },
          tooltip: { formatter: '{b}: {c}' },
          series: [
            {
              type: 'treemap',
              visibleMin: 300,
              label: { show: true, formatter: '{b}' },
              itemStyle: { borderColor: '#fff' },
              roam: false,
              nodeClick: false,
              data: [...test_data],
              breadcrumb: { show: false }
            }
          ]
        }} />
      </div>
    </div>

    <!-- English Story -->
    <div class="carousel-item" id="monthly-trend-story" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">Top 10 Areas by Billed Services</h2>
      <ul style="padding-left: 20px;">
        <li>This chart visualizes the top 10 service categories by billed services in selected regions of Telangana.</li>
        <li>The data is derived from various energy distribution companies such as TGSPDCL and TGNPDCL.</li>
        <li>Each category is represented as a tile sized by the number of billed services under that category.</li>
        <li>This treemap format allows for quick comparison of service usage across sectors.</li>
        <li>The analysis excludes 'domestic' and 'non-domestic' categories to highlight other key sectors.</li>
        <li>Notable categories include agriculture consumption, temporary supply, EV charging, and commercial usage.</li>
        <li>Agriculture consumption, especially in northern Telangana, shows high billing patterns due to irrigation needs.</li>
        <li>EV charging categories reflect the growing adoption of electric vehicles in urban and semi-urban regions.</li>
        <li>Temporary supply services capture short-term consumption such as construction or public events.</li>
        <li>Commercial consumption represents retail, business complexes, and institutional buildings.</li>
        <li>This dataset helps energy planners identify where demand is concentrated outside residential usage.</li>
        <li>The treemap also allows comparison across both northern (TGNPDCL) and southern (TGSPDCL) regions.</li>
        <li>The visual makes it easier for stakeholders to prioritize sectors for energy efficiency improvements.</li>
        <li>It also supports decision-making for power allocation and load balancing strategies.</li>
        <li>Energy regulators and distribution companies can use this insight to optimize operations and tariffs.</li>
        <li>It helps in understanding which sectors drive energy demand growth over time.</li>
        <li>The exclusion of domestic categories shifts focus to industrial, commercial, and emerging uses like EVs.</li>
        <li>Policy planners can identify gaps or anomalies in billed service patterns region-wise.</li>
        <li>The dataset provides monthly updated insights, making it relevant for near real-time planning.</li>
        <li>Overall, this treemap visualization is an essential tool for energy sector diagnostics in Telangana.</li>
      </ul>
    </div>

    <!-- Telugu Story -->
    <div class="carousel-item" id="monthly-trend-story-telugu" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">చెల్లించిన సేవల ప్రకారం టాప్ 10 ప్రాంతాలు</h2>
      <ul style="padding-left: 20px;">
        <li>ఈ చార్ట్ తెలంగాణలో ఎంపిక చేసిన ప్రాంతాల్లో చెల్లించిన సేవల ప్రకారం టాప్ 10 వర్గాలను చూపిస్తుంది.</li>
        <li>డేటా TGSPDCL మరియు TGNPDCL వంటి ఎనర్జీ డిస్ట్రిబ్యూషన్ కంపెనీల నుండి సేకరించబడింది.</li>
        <li>ప్రతి వర్గం చెల్లించిన సేవల ఆధారంగా పరిమాణాన్ని చూపించే బాక్సుగా ప్రాతినిధ్యం వహిస్తుంది.</li>
        <li>ఈ ట్రీమ్యాప్ ఫార్మాట్ వర్గాల మధ్య తక్షణంగా సరిపోల్చే అవకాశాన్ని ఇస్తుంది.</li>
        <li>ఇది 'డొమెస్టిక్' మరియు 'నాన్ డొమెస్టిక్' వర్గాలను మినహాయించి ఇతర ముఖ్యమైన రంగాలపై దృష్టి పెట్టుతుంది.</li>
        <li>ప్రధానంగా వ్యవసాయ వినియోగం, తాత్కాలిక సరఫరా, EV ఛార్జింగ్, వాణిజ్య వినియోగం చూపబడుతున్నాయి.</li>
        <li>ఉత్తర తెలంగాణలో వ్యవసాయ వినియోగం అధికంగా ఉండటం నీటిపారుదల అవసరాల వలన ఏర్పడింది.</li>
        <li>EV ఛార్జింగ్ వర్గాలు విద్యుత్ వాహనాల పెరుగుదలని ప్రతిబింబిస్తాయి.</li>
        <li>తాత్కాలిక సరఫరా సేవలు నిర్మాణాలు, సభలు వంటి తాత్కాలిక అవసరాలను సూచిస్తాయి.</li>
        <li>వాణిజ్య వినియోగం దుకాణాలు, కార్యాలయాలు మరియు సంస్థల భవనాలను సూచిస్తుంది.</li>
        <li>ఇది రెసిడెన్షియల్ వినియోగం కాకుండా ఏ రంగాల్లో ఎక్కువ డిమాండ్ ఉందో తెలియజేస్తుంది.</li>
        <li>ఉత్తర మరియు దక్షిణ ప్రాంతాల డేటా ఆధారంగా ప్రాంతీయ తేడాలను చూడవచ్చు.</li>
        <li>ఈ విశ్లేషణ ద్వారా శక్తి వినియోగాన్ని మెరుగుపరచడానికి ప్రాధాన్యత వర్గాలను గుర్తించవచ్చు.</li>
        <li>పవర్ పంపిణీ మరియు లోడ్ బేలెన్సింగ్ వ్యూహాల కోసం ఉపయోగపడుతుంది.</li>
        <li>విభాగాల ప్రకారం టారిఫ్‌లు రూపొందించడానికి ఇది సహాయపడుతుంది.</li>
        <li>ఇది ఏ రంగాలు శక్తి డిమాండ్‌ను పెంచుతున్నాయో చూపిస్తుంది.</li>
        <li>వేగంగా మారుతున్న వినియోగ ధోరణులను policymakers గుర్తించవచ్చు.</li>
        <li>ఈ డేటా నెలవారీగా నవీకరించబడుతుంది, ఇది సమకాలీన పరిశీలనకు ఉపయోగపడుతుంది.</li>
        <li>మొత్తంగా, ఇది తెలంగాణలో ఎనర్జీ వినియోగ విశ్లేషణకు కీలకమైన సాధనం.</li>
      </ul>
    </div>

    <!-- Hindi Story -->
    <div class="carousel-item" id="monthly-trend-story-hindi" style="background-color: #f9f9f9;">
      <h2 class="text-center font-bold text-lg mb-4">बिल की गई सेवाओं के अनुसार शीर्ष 10 क्षेत्र</h2>
      <ul style="padding-left: 20px;">
        <li>यह चार्ट तेलंगाना के चयनित क्षेत्रों में बिल की गई सेवाओं के अनुसार शीर्ष 10 श्रेणियों को दर्शाता है।</li>
        <li>डेटा TGSPDCL और TGNPDCL जैसे ऊर्जा वितरण कंपनियों से प्राप्त किया गया है।</li>
        <li>प्रत्येक श्रेणी को एक टाइल के रूप में दर्शाया गया है, जो बिल की गई सेवा की मात्रा को दर्शाता है।</li>
        <li>यह ट्रेमैप प्रारूप श्रेणियों के बीच त्वरित तुलना की सुविधा देता है।</li>
        <li>'डोमेस्टिक' और 'नॉन-डोमेस्टिक' को छोड़कर अन्य महत्वपूर्ण क्षेत्रों पर ध्यान केंद्रित किया गया है।</li>
        <li>प्रमुख श्रेणियों में कृषि खपत, अस्थायी आपूर्ति, EV चार्जिंग और वाणिज्यिक उपयोग शामिल हैं।</li>
        <li>उत्तर तेलंगाना में कृषि खपत उच्च है, जो सिंचाई की आवश्यकताओं को दर्शाता है।</li>
        <li>EV चार्जिंग क्षेत्र बिजली वाहनों के उपयोग में वृद्धि को दिखाता है।</li>
        <li>अस्थायी आपूर्ति सेवाएं निर्माण कार्यों या सार्वजनिक कार्यक्रमों जैसी जरूरतों को पूरा करती हैं।</li>
        <li>वाणिज्यिक उपयोग में दुकानें, कार्यालय और संस्थागत भवन शामिल होते हैं।</li>
        <li>यह दर्शाता है कि आवासीय उपयोग के बाहर कहां अधिक ऊर्जा की मांग है।</li>
        <li>उत्तर और दक्षिण क्षेत्रीय डेटा का तुलनात्मक विश्लेषण संभव है।</li>
        <li>यह ऊर्जा दक्षता में सुधार हेतु प्राथमिकता क्षेत्रों की पहचान में सहायक है।</li>
        <li>बिजली आवंटन और लोड बैलेंसिंग के लिए यह सहायक है।</li>
        <li>विभिन्न श्रेणियों के लिए टैरिफ तय करने में उपयोगी है।</li>
        <li>यह समय के साथ ऊर्जा मांग वृद्धि को ट्रैक करता है।</li>
        <li>नीति निर्माताओं को उपयोग पैटर्न में असामान्यताओं की पहचान करने में मदद करता है।</li>
        <li>मासिक अपडेट्स के कारण यह डेटा सटीक और अद्यतित रहता है।</li>
        <li>कुल मिलाकर, यह ट्रेमैप तेलंगाना के ऊर्जा क्षेत्र के लिए एक महत्वपूर्ण उपकरण है।</li>
      </ul>
    </div>
  </div>
</div>





<div id="percentageSubdivisionCarousel" class="carousel slide bar-chart-container" data-bs-ride="carousel" style="background-color: #f9f9f9; padding: 20px; border-radius: 12px;">
  <!-- Carousel Indicators -->
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#percentageSubdivisionCarousel" data-bs-slide-to="0" class="active"></button>
    <button type="button" data-bs-target="#percentageSubdivisionCarousel" data-bs-slide-to="1"></button>
    <button type="button" data-bs-target="#percentageSubdivisionCarousel" data-bs-slide-to="2"></button>
    <button type="button" data-bs-target="#percentageSubdivisionCarousel" data-bs-slide-to="3"></button>
  </div>

  <!-- Carousel Slides -->
  <div class="carousel-inner">
    <!-- Donut Chart Slide -->
    <div class="carousel-item active">
      <h2 class="text-center font-bold text-lg mb-4">Percentage of Subdivision by Total Services</h2>
      <div id="chart-container">
        <ECharts config={{
          color: ["#5A6C57", "#A59D84", "#526E48", "#997C70", "#A59D84", "#526E48", "#A59D84", "#9A7E6F", "#C1BAA1", "#9A7E6F"],
          tooltip: { formatter: '{b}: {c} ({d}%)' },
          series: [
            {
              type: 'pie',
              radius: ['40%', '70%'],
              data: [...donut_data],
            }
          ]
        }} />
      </div>
    </div>

    <!-- English Story -->
    <div class="carousel-item">
      <h2 class="text-center font-bold text-lg mb-4">Percentage of Subdivision by Total Services</h2>
      <ul style="padding-left: 20px;">
        <li>This chart displays the percentage distribution of services across various subdivisions within selected circles in Telangana.</li>
        <li>It includes data from TGNPDCL and TGSPDCL, covering both northern and southern parts of the state.</li>
        <li>The sectors covered are agriculture, domestic (EV), temporary, and non-domestic energy consumption.</li>
        <li>Each subdivision represents a service zone within a broader circle area under the Power Distribution Companies.</li>
        <li>Circle-wise filtering allows focused analysis based on administrative boundaries and operational zones.</li>
        <li>By grouping the data by division, we can observe which areas have higher total services in comparison.</li>
        <li>This visualization helps identify hotspots of electricity usage and infrastructure demand.</li>
        <li>The percentage calculation provides normalized data for better comparability.</li>
        <li>EV charging stations in both north and south have shown varying service loads across divisions.</li>
        <li>Temporary supply consumption data adds a dynamic usage component for short-term installations.</li>
        <li>Subdivisions with large-scale agricultural usage stand out due to high service counts.</li>
        <li>The chart provides planners and policymakers with insights to allocate resources effectively.</li>
        <li>Data ranges from 2019 to 2025 depending on the dataset and energy type.</li>
        <li>Smart grid planning relies on such detailed breakdowns of subdivisions by service intensity.</li>
        <li>Urban and rural disparities in service counts can be inferred from subdivision shares.</li>
        <li>The donut chart format ensures intuitive understanding of proportional contribution.</li>
        <li>Hovering on a segment reveals exact service volume and corresponding percentage.</li>
        <li>The data supports the state’s energy optimization and electrification strategy.</li>
        <li>Stakeholders can benchmark growth or decline of subdivisions over the years using this metric.</li>
        <li>Overall, this visualization reveals the service footprint of power distribution across Telangana subdivisions.</li>
      </ul>
    </div>

    <!-- Telugu Story -->
    <div class="carousel-item">
      <h2 class="text-center font-bold text-lg mb-4">మొత్తం సేవల ప్రకారం ఉపవిభాగాల శాతం</h2>
      <ul style="padding-left: 20px;">
        <li>ఈ చార్ట్ తెలంగాణలోని ఎంపిక చేసిన సర్కిళ్లలోని వివిధ ఉపవిభాగాలలో సేవల శాతాన్ని చూపుతుంది.</li>
        <li>ఇది TGNPDCL మరియు TGSPDCL నుండి డేటాను కలిగి ఉంది, ఇది రాష్ట్రం యొక్క ఉత్తర మరియు దక్షిణ భాగాలను కవర్ చేస్తుంది.</li>
        <li>వ్యవసాయం, గృహ వినియోగం (EV), తాత్కాలిక మరియు అగ్రీహ వినియోగం విభాగాలను కలిగి ఉంది.</li>
        <li>ప్రతి ఉపవిభాగం ఒక పెద్ద సర్కిల్‌లోని సేవా జోన్‌గా ఉంటుంది.</li>
        <li>సర్కిల్ ఆధారంగా డేటాను ఫిల్టర్ చేయడం ద్వారా స్థానిక పరిపాలన మరియు కార్యకలాపాలను విశ్లేషించవచ్చు.</li>
        <li>డివిజన్ వారిగా గ్రూప్ చేయడం ద్వారా ఎక్కువ సేవలు కలిగిన ప్రాంతాలను గుర్తించవచ్చు.</li>
        <li>ఇది విద్యుత్ వినియోగానికి సంబంధించిన అత్యంత చురుకైన ప్రాంతాలను గుర్తించడానికి సహాయపడుతుంది.</li>
        <li>శాతం లెక్కింపు డేటాను సామాన్యంగా చూపించి సరిపోల్చడాన్ని సులభతరం చేస్తుంది.</li>
        <li>EV ఛార్జింగ్ స్టేషన్ల సేవల లోడ్ ఉపవిభాగాల వారీగా భిన్నంగా ఉంది.</li>
        <li>తాత్కాలిక సరఫరా డేటా తాత్కాలిక అవసరాలను వివరంగా చూపిస్తుంది.</li>
        <li>వ్యవసాయ సేవల మోతాదుతో ఉన్న ఉపవిభాగాలు గణనీయంగా కనిపిస్తాయి.</li>
        <li>ప్రణాళికా కర్తలకు వనరుల కేటాయింపుకు ఇది సహాయపడుతుంది.</li>
        <li>డేటా 2019 నుండి 2025 వరకు అందుబాటులో ఉంది.</li>
        <li>స్మార్ట్ గ్రిడ్ ప్రణాళికకు ఈ రకమైన ఉపవిభాగాల విశ్లేషణ కీలకం.</li>
        <li>పట్టణ మరియు గ్రామీణ విభిన్నతలను కూడా దీనివల్ల తెలుసుకోవచ్చు.</li>
        <li>డోనట్ చార్ట్ రూపం ద్వారా శాతం బాగా అర్థమవుతుంది.</li>
        <li>చార్ట్‌పై హోవర్ చేయడం ద్వారా ఖచ్చితమైన సేవల సంఖ్య మరియు శాతాన్ని తెలుసుకోవచ్చు.</li>
        <li>ఈ డేటా రాష్ట్ర విద్యుతీకరణ వ్యూహానికి కీలకం.</li>
        <li>సబ్‌డివిజన్ సేవల ప్రగతిని సంవత్సరాల వారీగా సరిపోల్చవచ్చు.</li>
        <li>మొత్తంగా, ఈ చార్ట్ తెలంగాణలో విద్యుత్ పంపిణీ సేవల విస్తృతిని చూపిస్తుంది.</li>
      </ul>
    </div>

    <!-- Hindi Story -->
    <div class="carousel-item">
      <h2 class="text-center font-bold text-lg mb-4">कुल सेवाओं के अनुसार उपखंडों का प्रतिशत</h2>
      <ul style="padding-left: 20px;">
        <li>यह चार्ट तेलंगाना के चयनित सर्किलों में विभिन्न उपखंडों में सेवाओं के प्रतिशत वितरण को दिखाता है।</li>
        <li>इसमें TGNPDCL और TGSPDCL का डेटा शामिल है जो राज्य के उत्तर और दक्षिण दोनों हिस्सों को कवर करता है।</li>
        <li>कृषि, घरेलू (EV), अस्थायी और गैर-घरेलू ऊर्जा खपत जैसे क्षेत्रों को शामिल किया गया है।</li>
        <li>प्रत्येक उपखंड एक बड़े सर्किल क्षेत्र में सेवा क्षेत्र का प्रतिनिधित्व करता है।</li>
        <li>सर्किल के अनुसार फ़िल्टरिंग स्थानीय प्रशासन और संचालन क्षेत्रों का विश्लेषण करने में मदद करती है।</li>
        <li>डिवीजन के आधार पर समूहबद्ध करने से यह देखा जा सकता है कि किन क्षेत्रों में सेवाएँ अधिक हैं।</li>
        <li>यह विज़ुअल उन क्षेत्रों को उजागर करता है जहां बिजली की मांग अधिक है।</li>
        <li>प्रतिशत गणना तुलनात्मक विश्लेषण को आसान बनाती है।</li>
        <li>उत्तर और दक्षिण दोनों में EV चार्जिंग स्टेशनों की सेवा भार अलग-अलग डिवीजनों में भिन्न है।</li>
        <li>अस्थायी आपूर्ति खपत डेटा अस्थायी प्रतिष्ठानों के लिए जानकारी देता है।</li>
        <li>जहां कृषि उपयोग अधिक है, वहां उपखंडों में सेवाओं की संख्या अधिक होती है।</li>
        <li>यह योजना निर्माताओं को संसाधन आवंटन में सहायता करता है।</li>
        <li>डेटा 2019 से 2025 तक उपलब्ध है।</li>
        <li>स्मार्ट ग्रिड योजना के लिए उपखंड-वार विश्लेषण महत्वपूर्ण है।</li>
        <li>शहरी और ग्रामीण क्षेत्रों के बीच की असमानता को भी समझा जा सकता है।</li>
        <li>डोनट चार्ट प्रारूप समग्र योगदान को स्पष्ट रूप से प्रदर्शित करता है।</li>
        <li>सेगमेंट पर होवर करने से सटीक सेवा मात्रा और प्रतिशत दिखाई देता है।</li>
        <li>यह डेटा राज्य की ऊर्जा अनुकूलन नीति का समर्थन करता है।</li>
        <li>यह विश्लेषण वर्षों के दौरान उपखंडों की प्रगति को मापने में मदद करता है।</li>
        <li>कुल मिलाकर, यह विज़ुअल तेलंगाना में बिजली वितरण सेवाओं की पहुंच को उजागर करता है।</li>
      </ul>
    </div>
  </div>
</div>

</Grid>
</div>

















