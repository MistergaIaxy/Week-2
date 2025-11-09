// Singer data
const singers = [
    {
        name: "Adele",
        DOB: "May 5, 1988",
        Hometown: "London, England",
        bestsong: "Easy On Me, Skyfall, Rolling in the Deep"
    },
    {
        name: "Frank Sinatra",
        DOB: "December 12, 1915",
        Hometown: "Hoboken, New Jersey, USA",
        bestsong: "My Way, I Love You Baby, 'New York, New York'"
    },
    {
        name: "Tama Impala",
        DOB: "January 20, 1986",
        Hometown: "Western Australia, Australia",
        bestsong: "The Less I Know The Better, Borderline, Let It Happen"
    },
    {

        name:"Bruno Mars",
        DOB:"October 8, 1985",
        Hometown:"Honolulu, Hawaii, USA",
        bestsong:"Just The Way You Are, Locked out of Heaven, Uptown Funk"
    },
];
// Function to populate the singer table
function SingerTable() {
    const tableBody = document.getElementById('singerTableBody');
    
    singers.forEach(singer => {
        const row = document.createElement('tr');
        
        const name = document.createElement('td');
        name.textContent = singer.name;
        
        const Dob = document.createElement('td');
        Dob.textContent = singer.DOB;
        
        const song = document.createElement('td');
        song.textContent = singer.bestsong;
        
        const hometown = document.createElement('td');
        hometown.textContent = singer.Hometown;
        
        
        row.appendChild(name);
        row.appendChild(Dob);
        row.appendChild(song);
        row.appendChild(hometown);
        
        // Add row to the table body
        tableBody.appendChild(row);
    });
}

document.addEventListener('DOMContentLoaded', SingerTable);