const placeholder = {
  probabilities: [
    { key: 'hot', title: 'Very Hot', percent: 28, color: 'bg-rose-500' },
    { key: 'cold', title: 'Very Cold', percent: 12, color: 'bg-sky-500' },
    { key: 'wet', title: 'Very Wet', percent: 42, color: 'bg-blue-600' },
    { key: 'windy', title: 'Very Windy', percent: 33, color: 'bg-yellow-500' },
    { key: 'uncomfortable', title: 'Very Uncomfortable', percent: 20, color: 'bg-pink-600' }
  ],
  charts: {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    temperature: [2,4,8,12,16,20,22,21,17,12,6,3],
    precipitation: [70,50,80,60,45,30,20,25,40,60,80,90],
    windspeed: [3,4,5,4,4,5,6,5,4,4,3,3],
    aqi: [40,38,35,50,60,72,88,85,70,55,45,42]
  }
}

export default placeholder
