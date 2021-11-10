/**
* Class CourseThemeListView extends of Backbone View
* @author TuProyecto || Desarrollador : @ayn
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.CourseCreateOrganizer= Backbone.View.extend({
        el: '#crear_organizador',
        //template: _.template( ($('#form-add-organizers').html() || '') ),

		events: {
            'submit #formAddOrganizers': 'AddOrganizer',
		},

        initialize : function(opts) {
 

            // Collection attachments
            this.OrganizerModel = new app.OrganizerModel();

			// Events Listener
			//this.listenTo( this.model, 'change', this.render );
			//this.listenTo( this.OrganizerModel, 'add', this.addCourseContent );
			//this.listenTo( this.OrganizerModel, 'reset', this.addCourseContents );
            this.listenTo( this.OrganizerModel, 'request', this.loadSpinner );
            this.listenTo( this.OrganizerModel, 'sync', this.responseServer );
		},
        /**
            * response of the server
            */
        responseServer: function ( model, resp, opts ) {
            console.log('responseServer');
            window.Misc.removeSpinner({
                wrap: _this.$el,
                direct: false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox({
                        text: resp.message,
                        type: 'success',
                        closeTime: 5000
                    });


                }else {
                    window.Misc.showAlertBox({
                        text: resp.errors,
                        type: 'alert',
                        closeTime: 5000
                    });

                }
            }

            
        },

        loadSpinner: function () {
            console.log('loadSpinner');
            window.Misc.setSpinner( this.$el );
        },
 
        AddOrganizer: function (e) {
            e.preventDefault()
          //  console.log("hola store");
            var _this = this;
            var direction = $('#direction').val();
            var _token2 = $("input[name=_token]").val();
            var orga = $(e.target).nestable('serialize');
 

        /*    var organizer = {
                _token: $("input[name=_token]").val(),
                nombre_patrocinador: $('#nombre_patrocinador').val(),
                imagen_patrocinador: $('#imagen_patrocinador').val(),
            }
              console.log(organizer);
*/
              window.Misc.setSpinner( this.$el );

             // this.organizer = new app.OrganizerModel({nombre_patrocinador: $('#nombre_patrocinador').val(), imagen_patrocinador:  $('#imagen_patrocinador').val()});
              this.organizer = new app.OrganizerModel();

              this.organizer.save(
                {
                  nombre_patrocinador: $('#nombre_patrocinador').val(), 
                  imagen_patrocinador:  $('#imagen_patrocinador').val()
                },
                {
                    success: function (resp, state, jqXHR) {
                     //   console.log('todo bien success');
                        window.Misc.removeSpinner({
                            wrap: _this.$el,
                            direct: false
                        });
           
                        //complete proccess                  
                            if( state.success == true ){
                                window.Misc.showAlertBox({
                                    text: state.message,
                                    type: 'success',
                                    closeTime: 5000
                                });
                      
                                e.target.reset()

                            }else {
                              //  console.log('showAlertBox 1');
                                window.Misc.showAlertBox({
                                    text: state.message,
                                    type: 'alert',
                                    closeTime: 5000
                                });        
                            }
               
                    },
                    error: function (xhr, ajaxOptions, thrownError) {
                      //  console.log('showAlertBox 2');
                        window.Misc.showAlertBox({
                            text: 'Error, recarge navegador',
                            type: 'alert',
                            closeTime: 5000
                        });
                    }
                });

                
                if ( !this.organizer.isValid() ) {
                 
                    window.Misc.showAlertBox({
                        text: this.organizer.validationError,
                        type: 'alert',
                        closeTime: 5000

                    });

                    window.Misc.removeSpinner({
                        wrap: _this.$el,
                        direct: false
                    });
                     
                }

             /* $.ajax({
                url: window.Misc.urlFull( Route.route('patrocinador') ),
                type: "POST",
                data: organizer,
                beforeSend: function () {
                  console.log('enviando usuaro');
                },
                success: function (response) {
                  console.log('respuesta ',response)
                },
                errr: function (err) {
                  console.log('error ', err);
                }
              });*/

/*              $.post( window.Misc.urlFull( Route.route('patrocinador.index') ), {
               '_token': $('meta[name=csrf-token]').attr('content'),
                data: organizer
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

 
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });
 
                    }
                }
            });*/
        }
 
	});

    new app.CourseCreateOrganizer()

})(jQuery, this, this.document);
