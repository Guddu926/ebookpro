export const camelCase = (name: string) => {
   const featureSplit = name.split("-")
    const featureArray = featureSplit.map((item)=>{
        const firstLetter = item.charAt(0).toUpperCase();
        console.log(firstLetter);
        const restOfString = item.slice(1);
        return (firstLetter + restOfString);
    })
    const feature = featureArray.join("");
    return feature
}