/**
* Class OutputCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OutputCreateEditView = Backbone.View.extend({
        el: '#output-content',
        template: _.template( ($('#module-resource-course-tpl').html() || '') ),
        events: {
            // 'submit #form-course': 'addCourse',
            'change #codigo_modulo': 'onData'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            //
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$('#module-resource').html( this.template );

            // init plugins
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }
        },

        // Change data
        onData: function (e) {
            e.preventDefault();

            var module_code = $(e.target).val();
console.log(window.Misc.urlFull( Route.route('curso.index') ));
            var course = window.Misc.urlFull( Route.route('curso.index') );
            if(module_code == window._tp.getModule['course']){
                this.$('#resource_module').attr('data-ajax--url', course);
                this.ready();
            }
        },
    });

})(jQuery, this, this.document);
