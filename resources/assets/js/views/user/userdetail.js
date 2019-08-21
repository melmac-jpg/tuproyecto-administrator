/**
* Class UserDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserDetailView = Backbone.View.extend({

        el: '#user-content',
        templateMultiSelect: _.template( ($('#multiselect-tpl').html() || '') ),
        templateMentoring: _.template( ($('#mentor-detail-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            userCode: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this,'render');
            if( _.isObject(opts) && opts.parameters ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.mentorModel = new app.MentorModel();
            this.mentorModel.idAttribute = 'codigo_usuario';
            this.mentorModel.set( {codigo_usuario:this.parameters['userCode']}, {'silent':true} );
            this.mentorModel.fetch({'codigo_usuario':this.parameters['userCode']});


            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
            this.listenTo( this.mentorModel, 'sync', this.render );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = {};
            attributes.codigo_usuario = this.parameters['userCode'];
            attributes.roles = this.collection.toJSON();
            attributes.owner = true;
            attributes.mentor = this.mentorModel.toJSON() ;

            this.$('#multiple-select').html( this.templateMultiSelect( attributes ) );
            this.$('#mentoring-content').html( this.templateMentoring( attributes) );
            this.onShowActivitiesLog();

           // Render view Organizers event
            this.mentorSpecialitiesView = new app.MentorEditSpecialities({
                el: this.$wrapperOrganizers,
                model: this.mentorModel
            });

            this.mentorSpecialitiesView.render();

            this.ready();
        },

        /**
         * render info asisstance
         */
        renderInfoAsisstance: function (model, value, opts) {

            this.$('#mentor-asisstance-container .content-assistance-mentoring').removeClass('editing').html( this.templateAsisstance(this.mentorModel.toJSON()) );
            this.ready();
        },

        /**
         * render info experience
         */
        renderInfoExperience: function (model, value, opts) {

            this.$('#mentor-experience-container .content-experience-mentor').removeClass('editing').html( this.templateExperience(this.mentorModel.toJSON()) );
            this.ready();
        },

        /**
         * render info Expertise
         */
        renderInfoExpertise: function (model, value, opts) {

            this.$('#mentor-expertise-container').html( this.templateExpertise(this.mentorModel.toJSON()) );
            this.ready();
        },

        /**
         * render info Level Development
         */
        renderInfoLevelDev: function (model, value, opts) {

            this.$('#mentor-level-development-container').html( this.templateLevelDev(this.mentorModel.toJSON()) );
            this.ready();
        },

        /**
         * render info Socials
         */
        renderInfoSocials: function (model, value, opts) {
            this.$('#mentor-socials-container').html( this.templateSocials(this.mentorModel.toJSON()) );
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        // show activities log
        onShowActivitiesLog: function () {
            this.viewActivityLog = new app.ActivityLogView({
                parameters: {
                    'causer': this.parameters['userCode'],
                    'type': 'full'
                }
            });
            this.viewActivityLog.render();
        }
   });

})(jQuery, this, this.document);
