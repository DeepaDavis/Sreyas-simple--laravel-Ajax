  $(function(){


    $('#newModal').on('shown.bs.modal', function () {
        $("#dob").datepicker();
        $("#doj").datepicker();
    });
    // $( "#dob").datepicker();
    // $( "#doj" ).datepicker();  

    $(".saveEmployee").click(function(){
       var name= $('input[name="name"]').val();
       var email=$('input[name="email"]').val();
       var gender=$('select[name="gender"]').val();
       var dob=$('input[name="dob"]').val();
       var doj=$('input[name="doj"]').val();
       var address= $('textarea[name="address"]').val();
       var department_id= $('select[name="department_id"]').val();
       var designation_id=$('select[name="designation_id"]').val();
       var image=$('input[name="image"]').val();
      //console.log(name);
      //console.log("Button clicked", name, email, gender, dob, doj, address, department_id, designation_id, image);

      $.ajax({

            type : "POST",
            url  : $("#newModal").attr("save-action"),
            headers: {
              'X-CSRF-TOKEN': $("#newModal").attr("token")
            },
            data : {
                   'name': name,
                   'email': email,
                   'gender': gender,
                   'dob': dob,
                   'doj': doj,
                   'address': address,
                   'department_id': department_id,
                   'designation_id':designation_id,
                   'image':image
                  },
     
           success:function(response){
                //console.log($("#newModal").attr("save-action"));
                
                return(response);
           },
          //   error: function (xhr, status, error) 
          //   {
          //       console.error("AJAX Error:");
          //       console.error("Status:", status);
          //       console.error("Error:", error);
          //       console.error("Response:", xhr.responseText);

          //       // Optional alert
          //       alert("Something went wrong. Please try again.");
          // }

          error: function (xhr) {
              if (xhr.status === 422) {
                  let errors = xhr.responseJSON.errors;
                  let errorMsg = "";

                  $.each(errors, function (key, value) {
                      errorMsg += value[0] + "\n";
                  });

                  alert(errorMsg);
              } else {
                  alert("Unexpected error occurred.");
              }
          }


        });

    });
  });