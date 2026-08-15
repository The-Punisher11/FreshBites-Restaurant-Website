function TeamPage() {
  const teamMembers = [
    {
      name: "Adham Ibrahim",
      role: "Lead Developer",
      
      
    },
    {
      name: "Hamza Mohamed",
      role: "UI/UX Designer",
      
      
    },
    {
      name: "Mayada Tarek",
      role: "Home Page Developer",
      
      
    },
    {
      name: "Rodaina Waleed",
      role: "Team Page Designer",
      
      
    }
  ];

  return (
    <div className="py-10">
      <h2 className="text-4xl font-bold text-[#1b4332] text-center mb-4">Our Team</h2>
      <p className="text-center text-gray-500 mb-10 max-w-lg mx-auto">
        Meet the Amazing People Behind FreshBites
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {teamMembers.map(function (member) {
          return (
            <div key={member.name} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow duration-200">
             
              <h3 className="font-bold text-lg mt-4">{member.name}</h3>
              <p className="text-[#2d6a4f] font-medium text-sm">{member.role}</p>
              
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TeamPage;